// Trade facts checked on official sites on 2026-12-04, shared by the per-trade guides.
// PLUMBING_TOOLS: software plumbing shops run, from each maker's plumbing page and pricing page. Successware and Profit
// Rhino were left out because their own pages could not be read that day.
// TRADE_PROOF: per blueprint trade key, the outside records that vouch for a business in that trade (license,
// certification with a public lookup, maker contractor program, association directory). Programs whose name or
// existence couldn't be confirmed on the official site were dropped (LiftMaster's site refused every visit, so it is left out).

export const PLUMBING_TOOLS = [
  { name: "ServiceTitan", url: "https://www.servicetitan.com/industries/plumbing-software", does: "Call booking, automated dispatch with route planning, a central price book, memberships and service agreements, customer financing, and customer records that show each home's equipment.", fits: "Shops with 4 or more trucks. ServiceTitan's own page says 1 to 2 truck shops may do better with a lighter tool.", price: "Quote only" },
  { name: "Housecall Pro", url: "https://www.housecallpro.com/industries/plumbing-software/", does: "Scheduling and dispatch, online booking, good/better/best estimates from a flat-rate price book, recurring service plans, equipment tracking, financing, invoicing and QuickBooks Online sync.", fits: "Solo plumbers to small crews", price: "From $59 a month billed annually, $79 billed monthly", priceUrl: "https://www.housecallpro.com/pricing/" },
  { name: "Jobber", url: "https://www.getjobber.com/industries/plumbing-software/", does: "Good/better/best quotes on site, scheduling by drive time, on-my-way texts, invoicing and payment in the field, and financing through Wisetack.", fits: "Solo plumbers to small crews", price: "From $29 a month billed annually, $49 billed monthly", priceUrl: "https://www.getjobber.com/pricing/" },
  { name: "Workiz", url: "https://www.workiz.com/industries/plumbing-software/", does: "Drag-and-drop or AI dispatching, card, ACH and financing payments, and service plans that pre-book recurring work such as tank cleanings and inspections.", fits: "Crews of 2 or more", price: "Quote only" },
  { name: "FieldEdge", url: "https://fieldedge.com/plumbing-software/", does: "A central dispatch board, flat-rate pricing for consistent quotes, service agreements kept with work order history, and QuickBooks sync.", fits: "Small and mid-size multi-truck shops", price: "Quote only" },
  { name: "Service Fusion", url: "https://www.servicefusion.com/plumbing-software", does: "A drag-and-drop schedule, estimates built from saved products and services with e-signature, job history, and field payments, with no per-user fees.", fits: "Small crews to growing shops", price: "From $220 a month billed annually, $259 billed monthly", priceUrl: "https://www.servicefusion.com/pricing" },
  { name: "The New Flat Rate", url: "https://thenewflatrate.com/plumbing-flat-rate-software-the-new-flat-rate", does: "Not a CRM: a plumbing flat-rate price book with a five-option menu for every task, used alongside ServiceTitan, Housecall Pro and other dispatch software.", fits: "Shops that want flat-rate menus on top of their job app", price: "Its own pages disagree, so confirm on a demo" },
];

const CSLB = "https://www.cslb.ca.gov/About_Us/Library/Licensing_Classifications/";
const L = (name, url, shows) => ({ name, type: "license", url, shows, lookup: true });
const C = (name, url, shows, lookup = true) => ({ name, type: "certification", url, shows, lookup });
const M = (name, url, shows, lookup = true) => ({ name, type: "maker", url, shows, lookup });
const A = (name, url, shows) => ({ name, type: "association", url, shows, lookup: true });

export const TRADE_PROOF = {
  roofing: [
    L("State roofing license, where your state issues one (California's is the C-39)", CSLB, "The state checked experience, an exam and insurance. Not every state licenses roofers statewide."),
    M("GAF contractor locator (GAF Certified, Master Elite)", "https://www.gaf.com/en-us/roofing-contractors", "GAF, which calls itself North America's largest roofing manufacturer, lists certified roofers in its zip-code finder and trusts them to offer its strongest guarantees and warranties."),
    M("Owens Corning Roofing Contractor Network", "https://www.owenscorning.com/en-us/roofing/contractors", "Owens Corning lists the roofer in its zip-code finder as a Preferred or Platinum Preferred contractor."),
    M("CertainTeed Find a Pro (ShingleMaster)", "https://www.certainteed.com/find-a-pro", "CertainTeed gives each credentialed roofer a public profile with the year it earned the credential."),
    A("NRCA member directory", "https://nrca.net/Members", "Membership in the National Roofing Contractors Association, searchable by zip code."),
  ],
  hvac: [
    L("State HVAC or mechanical license (Texas TDLR, California's C-20)", "https://www.tdlr.texas.gov/acr/", "The state lets the business install and service heating and cooling, and anyone can check it online. Some states license HVAC locally."),
    C("NATE-certified technicians", "https://natex.org/homeowner/find-a-contractor-with-nate-certified-technicians/find-a-contractor-with-nate-certified-technicians", "Your techs passed NATE's independent skills tests. NATE certifies people, so say \"NATE-certified technicians\", not \"a NATE-certified company\"."),
    M("Carrier Factory Authorized Dealer", "https://www.carrier.com/us/en/residential/carrier-factory-authorized-dealers/", "Carrier lists the dealer as factory-trained, licensed and insured in its zip-code finder."),
    M("Trane Comfort Specialist", "https://www.trane.com/residential/en/dealer-locator/", "Trane recognizes the dealer for training and service; Trane says every Comfort Specialist holds a 4.6 or higher Google rating."),
    A("ACCA contractor locator", "https://hvac-contractors.acca.org/locator", "Membership in the Air Conditioning Contractors of America, which runs a homeowner-facing locator."),
  ],
  plumbing: [
    L("State or local plumbing license (Texas TSBPE, California's C-36)", "https://tsbpe.texas.gov/find-a-licenseregistration/", "A licensed master plumber stands behind the business. Some states license plumbers by city or county instead."),
    A("PHCC Find A Contractor", "https://www.phccweb.org/tools-resources/find-a-contractor/", "Membership in the Plumbing-Heating-Cooling Contractors association, searchable by zip code."),
    M("Rheem Find a Pro (Rheem Pro Partner)", "https://www.rheem.com/find-a-pro/", "The plumber is an independent pro listed by a major water heater maker."),
  ],
  electricians: [
    L("State electrical contractor license (Texas TDLR, California's C-10)", "https://www.tdlr.texas.gov/electricians/", "The business works under a licensed master electrician with the insurance the state requires. A few states license locally."),
    A("NECA Find a Contractor", "https://www.necanet.org/about-neca/directories/find-a-contractor", "Membership in the National Electrical Contractors Association, searchable by zip code or company name."),
    M("Generac dealer locator", "https://www.generac.com/home-standby-generators/home-dealer-locator/", "Generac lists the electrician as an authorized standby generator dealer, with a tier that reflects factory training."),
    M("Tesla Certified Installer (Powerwall)", "https://www.tesla.com/support/certified-installers?productType=powerwall", "Tesla lists the company as certified to install Powerwall batteries in that area."),
  ],
  "garage-door-repair": [
    L("State contractor license where required (California's C-61/D-28 doors and gates)", "https://www.cslb.ca.gov/Resources/GuidesAndPublications/GetLicensedToBuild.pdf", "Where the state requires it, the company may legally install and repair doors and openers. Many states have no garage door license."),
    C("IDEA Dealer Accreditation", "https://doors.org/idea-accreditation/", "The company passed six industry exams and documented its insurance, licensing, years in business and reputation. There's no public list, so show the certificate.", false),
    A("IDA Find a Qualified Professional", "https://doors.org/find-a-qualified-professional/", "Membership in the International Door Association, searchable by zip code."),
    M("Clopay dealer locator", "https://www.clopaydoor.com/dealer-locator", "Clopay lists the dealer and its tier in its zip-code finder."),
  ],
  "tree-service": [
    C("ISA Certified Arborist on staff", "https://www.treesaregood.org/findanarborist", "Someone at the company passed the International Society of Arboriculture exam. Anyone can verify the credential, which belongs to the person, not the company."),
    C("TCIA Accreditation", "https://www.tcia.org/TCIA/Directories/FindQualifiedTreeCare.aspx", "A third party checked the company's safety, training, ethics and customer satisfaction. This is the company-level credential."),
    A("TCIA member directory", "https://www.tcia.org/TCIA/Directories/TreeCareCompanyDirectory.aspx", "Membership in the Tree Care Industry Association, searchable by state."),
    L("State tree expert license where required (Maryland, New Jersey)", "https://dnr.maryland.gov/forests/Pages/licensed-tree-experts.aspx", "In the states that license tree work, the state lets the company do or advertise tree care. Elsewhere, check with your city."),
  ],
  "pest-control": [
    L("State pest control business and applicator license (Florida FDACS, California SPCB)", "https://aessearch.fdacs.gov/companysearchr.asp", "The state licenses the business and its applicators to treat homes, usually through the state agriculture department."),
    C("QualityPro accreditation", "https://www.qualitypro.org/find-a-pro/", "An industry standard that QualityPro says fewer than 3% of US pest control companies have earned."),
    A("NPMA Find a Pest Control Professional", "https://www.pestworld.org/find-a-pest-control-professional/", "Membership in the National Pest Management Association, searchable by zip code on its consumer site."),
  ],
  painting: [
    C("EPA Lead-Safe Certified Firm (RRP)", "https://cdxocsppapps.epa.gov/ocspp-oppt-lead/firm-location-search", "The company is certified to work around lead paint, which matters in homes built before 1978. Firms certified by one of the states that run their own program may not show in EPA's search."),
    A("Painting Contractors Association member directory", "https://pcapainted.org/member-directory", "Membership in the PCA (formerly PDCA), searchable by city, state or zip code."),
    L("State contractor license where required (California's C-33)", CSLB, "Where painters must be licensed, the state lets the company take paid painting jobs. Many states don't license painters."),
  ],
  landscaping: [
    C("Landscape Industry Certified (NALP)", "https://www.landscapeprofessionals.org/LP/LP/Certification/landscape-certified-professionals.aspx", "Someone at the company passed NALP's exam in business management, hardscape, irrigation, softscape, turf or lawn care."),
    A("NALP Find a Landscape Professional", "https://www.landscapeprofessionals.org/LP/LP/About/Directory/Smart_Maps/Landscape-Professional-Directory.aspx", "Membership in the National Association of Landscape Professionals."),
    M("Belgard Authorized Contractor", "https://www.belgard.com/find-contractor/", "Belgard lists the hardscape contractor in its zip-code finder as meeting its installation standards."),
    M("Unilock Authorized Contractor", "https://unilock.com/find-contractor/", "Unilock checked references and insurance and backs installs with a workmanship guarantee. Homeowners are matched by form, not a public list.", false),
    L("State landscape contractor license where required (California's C-27)", CSLB, "Where required, the state lets the company take landscaping contracts. Applying pesticide or fertilizer usually needs a separate applicator license."),
  ],
  remodeling: [
    L("State contractor or home improvement license (California's B-2, Maryland MHIC)", "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CheckLicense.aspx", "An active state license for remodeling work, which homeowners can look up by number or name. Some places only issue a local license."),
    C("EPA Lead-Safe Certified Firm (RRP)", "https://cdxocsppapps.epa.gov/ocspp-oppt-lead/firm-location-search", "The firm is certified for lead-safe renovation in homes built before 1978. In states that run their own program, the state certifies instead."),
    C("NARI certifications (Certified Remodeler, CKBR and others)", "https://remodelingdoneright.nari.org/", "Someone at the company passed a National Association of the Remodeling Industry exam backed by verified experience."),
    C("NKBA designer credentials (CKBD, CMKBD)", "https://nkba.org/find-a-designer/", "Your kitchen or bath designer holds a National Kitchen & Bath Association credential. CKD and CBD are older titles NKBA no longer awards to new candidates."),
  ],
  "cleaning-services": [
    A("ISSA Residential member directory (formerly ARCSI)", "https://arcsidirectory.issa.com/", "Membership in ISSA Residential, the house-cleaning group of ISSA. ARCSI took that name in 2023."),
    C("ISSA Residential Professional House Cleaning certification", "https://www.issa.com/residential-cleaning/issa-residential-education-training-certification/", "The cleaner completed ISSA Residential's house-cleaning training and passed its exam. There's no public list, so show the certificate.", false),
    C("IICRC House Cleaning Technician", "https://www.iicrc.org/page/IICRCGlobalLocator", "A house-cleaning credential from the Institute of Inspection, Cleaning and Restoration Certification, whose locator lists certified firms and technicians."),
  ],
  "concrete-contractors": [
    L("State contractor license (California's C-8, Maryland MHIC for patios and driveways)", "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CheckLicense.aspx", "The business is licensed for concrete work where the state requires it, and the license can be looked up."),
    C("ACI Concrete Flatwork Finisher certification", "https://www.concrete.org/certification/verifyacertification.aspx", "A named crew member passed the American Concrete Institute's flatwork exams. The Finisher level needs a hands-on exam and 1,500 hours of finishing work."),
    C("CMHA hardscape contractor directory (pavers and walls)", "https://www.cmha.org/directories/hardscape-contractors/", "Installer certification for pavers, retaining walls or permeable pavers from the Concrete Masonry & Hardscapes Association (formerly ICPI)."),
    M("Belgard Authorized Contractor", "https://www.belgard.com/find-contractor/", "A paver and hardscape maker approved the company and lists it in its public locator."),
  ],
  "deck-builders": [
    L("State contractor or home improvement license (Maryland MHIC lists decks)", "https://labor.maryland.gov/license/mhic/mhicwhatishi.shtml", "The builder holds the state license where one is required, and homeowners can look it up. A deck permit is separate."),
    A("NADRA member directory", "https://nadra.org/membership/directory/builders", "Membership in the North American Deck and Railing Association, which says its member builders must be insured and licensed in their state."),
    M("TrexPro (Find a Builder)", "https://www.trex.com/find-a-builder/", "Trex accepted the builder into its contractor program and lists it, with its tier, in its public finder."),
    M("TimberTech Find a Contractor", "https://locator.timbertech.com/pro/", "TimberTech lists the contractor with a badge showing experience with its products and the labor warranty its work qualifies for."),
  ],
  "fence-companies": [
    L("State contractor or home improvement license (California's C-13, Maryland MHIC)", "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CheckLicense.aspx", "The company is licensed to build fences where the state requires it. Some places only require a local business license."),
    A("American Fence Association contractor locator", "https://www.americanfenceassociation.com/page/find_a_contractor/", "AFA membership, in a public locator homeowners can filter by project, product and credentials."),
    C("AFA Certified Fence Contractor (CFC)", "https://www.americanfenceassociation.com/certifications/certified_fence_contractor", "The owner or a senior leader passed AFA's installation and business exams after at least three years in the industry. The older \"Certified Fence Professional\" title is no longer offered.", false),
    M("Ameristar contractor locator (ornamental steel)", "https://www.ameristarperimeter.com/us/en/contact/contractor-locator", "The company installs Ameristar fence and appears in the maker's locator."),
  ],
  handyman: [
    L("Your state's minor-work limit (California and Arizona: under $1,000; Florida: under $2,500)", "https://www.cslb.ca.gov/Resources/PressReleases/2024/AB2622.FINAL.pdf", "Most states cap the jobs you can take without a contractor license, and some require ads to say you're not licensed. Above the cap, a license anyone can look up is the proof."),
    A("ACHP Handyman Directory", "https://handymanassociation.org/directory", "The handyman passed the Association of Certified Handyman Professionals' exam. ACHP says it is not a license."),
    C("EPA Lead-Safe Certified Firm (RRP)", "https://cdxocsppapps.epa.gov/ocspp-oppt-lead/firm-location-search", "Certified for lead-safe repair and painting in homes built before 1978, which covers a lot of handyman work in older houses."),
  ],
  "holiday-lighting": [
    { name: "BBB profile and accreditation", type: "other", url: "https://www.bbb.org/bbb-accreditation-standards", shows: "There's no trade license or certification for hanging seasonal lights, so a public BBB profile with complaint history is one of the few outside records.", lookup: true },
    M("Trimlight authorized dealer (permanent lighting)", "https://trimlight.com/get-a-quote", "Trimlight says its permanent lights are sold and installed only by factory-trained, authorized dealers. Homeowners reach dealers through a quote form.", false),
    { name: "Minnesota's permanent lighting bulletin", type: "other", url: "https://dli.mn.gov/sites/default/files/pdf/eli_bulletin_permanent_holiday_lighting.pdf", shows: "An example of a rule often missed: in Minnesota, installing permanent roofline lighting needs a licensed electrical contractor, even for plug-in and low-voltage systems.", lookup: false },
  ],
  "pressure-washing": [
    C("PWNA contractor directory and certifications", "https://www.pwna.org/find-a-contractor", "Power Washers of North America lists members and certified contractors (house wash, roof cleaning, flatwork and more). A member isn't necessarily certified."),
    C("UAMCC certification", "https://www.uamcc.org/business-directory/wpbdp_category/contractors-by-state/?l=p&wpbdp_sort=-field-1", "The company passed the United Association of Mobile Contract Cleaners' test in a specialty such as roof cleaning or wash water control, and appears in its state directory."),
    { name: "BBB profile and accreditation", type: "other", url: "https://www.bbb.org/bbb-accreditation-standards", shows: "There's no national pressure washing license, so a public BBB profile, a local business license and an insurance certificate do most of the vouching.", lookup: true },
  ],
};

