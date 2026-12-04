export interface CityConfig {
  slug: string;
  cityName: string;
  areaType?: "City" | "AdministrativeArea" | "Place";
  county: string;
  zipCodes: string[];
  h1Title: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  heroBadge: string;
  introDescription: string;
  localCharacteristics: {
    headline: string;
    points: string[];
  };
  propertyTypesServed: {
    title: string;
    desc: string;
  }[];
  servicesOffered: {
    title: string;
    href: string;
    desc: string;
  }[];
  localFaqs: {
    q: string;
    a: string;
  }[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
  neighboringCities: {
    name: string;
    href: string;
  }[];
}

export const citiesData: Record<string, CityConfig> = {
  "huntersville-nc": {
    slug: "/service-areas/huntersville-nc",
    cityName: "Huntersville, NC",
    areaType: "City",
    county: "Mecklenburg County",
    zipCodes: ["28078"],
    h1Title: "Pressure Washing in Huntersville, NC",
    metaTitle: "Pressure Washing Huntersville NC | House, Roof & Driveway Cleaning | Steam On Wheels",
    metaDescription: "Top-rated pressure washing in Huntersville, NC. Safe soft house washing, roof cleaning, driveway & concrete cleaning, deck & fence washing, and commercial building washing in Birkdale & 28078. Call (704) 516-9509.",
    primaryKeyword: "pressure washing Huntersville NC",
    secondaryKeywords: [
      "pressure washing Huntersville NC",
      "pressure washing company Huntersville NC",
      "house washing Huntersville NC",
      "soft washing Huntersville NC",
      "roof cleaning Huntersville NC",
      "driveway cleaning Huntersville NC",
      "concrete cleaning Huntersville NC",
      "sidewalk pressure washing Huntersville NC",
      "patio cleaning Huntersville NC",
      "deck cleaning Huntersville NC",
      "commercial pressure washing Huntersville NC",
      "residential pressure washing Huntersville NC",
      "exterior house cleaning Huntersville NC",
      "building washing Huntersville NC",
      "gutter cleaning Huntersville NC",
      "fence cleaning Huntersville NC",
      "brick cleaning Huntersville NC",
      "pool deck cleaning Huntersville NC",
      "power washing Huntersville NC",
      "affordable pressure washing Huntersville NC"
    ],
    heroBadge: "Huntersville, Birkdale & Skybrook Service",
    introDescription: "Steam On Wheels LLC provides residential and commercial pressure washing in Huntersville, NC (28078), delivering low-pressure house washing, soft roof cleaning, concrete and driveway stain removal, patio, deck, fence, and brick cleaning, gutter brightening, and commercial building washing across Birkdale Village, Skybrook, Vermilion, Northstone, and the Gilead Road corridor.",
    localCharacteristics: {
      headline: "Why Huntersville Homes & Businesses Need Specialized Exterior Cleaning",
      points: [
        "Tree-lined neighborhoods across Skybrook, Northstone, Olmsted, and Vermilion trap summer humidity and heavy spring pine pollen, accelerating green algae on vinyl, Hardie board, and brick siding as well as black Gloeocapsa magma streaks on asphalt roofs.",
        "Red Carolina clay and vehicle drips stain concrete driveways, pool decks, patios, and neighborhood sidewalks—requiring specialized iron-oxide and degreaser pre-treatments paired with rotary surface cleaners rather than damaging wand blasting.",
        "Active Homeowners Associations throughout Huntersville require algae-free siding, bright gutters, and clean wood or composite decks and fences to maintain curb appeal and avoid violation letters.",
        "High-traffic retail centers and restaurants around Birkdale Village, Sam Furr Road (NC-73), Statesville Road (US-21), and I-77 Exit 23/25 require overnight 200°F hot-water commercial building washing, sidewalk gum removal, and dumpster pad sanitization."
      ]
    },
    propertyTypesServed: [
      { title: "Single-Family Subdivision Homes", desc: "Complete exterior house washing, soft roof cleaning, brick cleaning, gutter brightening, and driveway pressure washing tailored for Huntersville HOA communities." },
      { title: "Outdoor Living: Decks, Patios, Fences & Pool Decks", desc: "Gentle low-pressure soft washing for pressure-treated wood and composite decks, paver patios, vinyl or cedar privacy fences, and slip-resistant pool deck cleaning." },
      { title: "Retail Storefronts, Restaurants & Plazas", desc: "After-hours commercial pressure washing, building washing, awning cleaning, sidewalk pressure washing, and 200°F dumpster pad degreasing around Birkdale and NC-73." },
      { title: "Corporate Parks & Multi-Family Communities", desc: "Scheduled exterior maintenance for Huntersville office complexes, medical buildings, townhomes, and HOA clubhouse walkways." }
    ],
    servicesOffered: [
      { title: "House Washing & Soft Washing", href: "/services/house-washing", desc: "Low-pressure (<100 PSI) exterior house cleaning safe for vinyl, Hardie board, brick, and stucco siding." },
      { title: "Roof Cleaning", href: "/services/roof-cleaning", desc: "ARMA-compliant soft wash roof cleaning that removes black algae streaks, moss, and lichen without shingle damage." },
      { title: "Driveway & Concrete Cleaning", href: "/services/driveway-cleaning", desc: "Rotary surface cleaning and hot-water degreasing for driveways, sidewalks, patios, and pool decks." },
      { title: "Concrete, Patio & Deck Cleaning", href: "/services/concrete-cleaning", desc: "Deep-pore flatwork restoration, brick cleaning, fence cleaning, and slip-hazard removal." },
      { title: "Commercial Building Washing", href: "/services/commercial-pressure-washing", desc: "Commercial pressure washing and building washing for Huntersville storefronts, plazas, and offices." },
      { title: "24/7 Emergency Cleanup", href: "/services/emergency-service", desc: "Rapid-response spill cleanup, graffiti removal, and urgent pre-inspection washing in Huntersville." }
    ],
    localFaqs: [
      { q: "What exterior surfaces do you clean in Huntersville, NC?", a: "We clean vinyl, brick, stucco, and Hardie board house siding, asphalt and metal roofs, concrete and paver driveways, sidewalks, patios, pool decks, wood and composite decks, fences, exterior gutter faces, and commercial building facades." },
      { q: "Do you offer affordable pressure washing packages for Huntersville homeowners?", a: "Yes. We provide free, itemized, no-obligation estimates and multi-service bundling (such as pairing house washing with driveway and patio cleaning) for affordable transparent pricing with zero hidden fees." },
      { q: "Is soft washing safe for painted brick, Hardie board, and landscaping in 28078?", a: "Yes. We use low-pressure soft washing with biodegradable detergents and thoroughly pre-soak and post-rinse surrounding lawns, shrubs, and flower beds." },
      { q: "Can you perform commercial pressure washing after hours in Birkdale or along Gilead Road?", a: "Yes. Our commercial crews work overnight and early morning schedules with 200°F hot-water units and $2,000,000 liability coverage so your customers and tenants are never disrupted." },
      { q: "How long does a full Huntersville house and driveway wash take?", a: "Most 2,000 to 3,500 sq ft Huntersville homes with driveway and sidewalk cleaning take approximately 2.5 to 4 hours from setup through final inspection." }
    ],
    testimonial: {
      quote: "Best house project decision we made all year. The before/after on our roof cedar shingles was shocking. Highly recommend their soft wash!",
      author: "Rebecca Lawrence",
      role: "Homeowner · Huntersville, NC"
    },
    neighboringCities: [
      { name: "Davidson", href: "/service-areas/davidson-nc" },
      { name: "Cornelius", href: "/service-areas/cornelius-nc" },
      { name: "Mooresville", href: "/service-areas/mooresville-nc" },
      { name: "Lake Norman", href: "/service-areas/lake-norman-nc" },
      { name: "Denver", href: "/service-areas/denver-nc" },
      { name: "Lincoln County", href: "/service-areas/lincoln-county-nc" }
    ]
  },

  "davidson-nc": {
    slug: "/service-areas/davidson-nc",
    cityName: "Davidson, NC",
    areaType: "City",
    county: "Mecklenburg & Iredell Counties",
    zipCodes: ["28036"],
    h1Title: "Pressure Washing in Davidson, NC",
    metaTitle: "Pressure Washing Davidson NC | Soft House, Roof & Brick Cleaning | Steam On Wheels",
    metaDescription: "Expert pressure washing in Davidson, NC (28036). Gentle soft washing for historic brick & wood homes, River Run roof cleaning, driveway, patio, deck & fence cleaning. Call (704) 516-9509.",
    primaryKeyword: "pressure washing Davidson NC",
    secondaryKeywords: [
      "pressure washing Davidson NC",
      "pressure washing company Davidson NC",
      "house washing Davidson NC",
      "soft washing Davidson NC",
      "roof cleaning Davidson NC",
      "driveway cleaning Davidson NC",
      "concrete cleaning Davidson NC",
      "sidewalk pressure washing Davidson NC",
      "patio cleaning Davidson NC",
      "deck cleaning Davidson NC",
      "commercial pressure washing Davidson NC",
      "residential pressure washing Davidson NC",
      "exterior house cleaning Davidson NC",
      "building washing Davidson NC",
      "gutter cleaning Davidson NC",
      "fence cleaning Davidson NC",
      "brick cleaning Davidson NC",
      "pool deck cleaning Davidson NC",
      "power washing Davidson NC",
      "affordable pressure washing Davidson NC"
    ],
    heroBadge: "Historic Downtown & River Run Specialists",
    introDescription: "Steam On Wheels LLC provides careful residential and commercial pressure washing in Davidson, NC (28036). From historic brick and painted-wood homes near Main Street and Davidson College to luxury golf and lakeside properties in River Run, Bradford, and West Branch, we deliver safe soft washing, roof cleaning, driveway and concrete restoration, and deck, fence, and patio care.",
    localCharacteristics: {
      headline: "Protecting Historic & Executive Architecture Across Davidson, NC",
      points: [
        "Davidson's mature oak and maple canopy shades historic Main Street homes and college-area properties, retaining dampness that promotes thick green algae, moss, and lichen on slate, metal, and architectural shingle roofs.",
        "Century-old brick masonry, lime mortar joints, and vintage cedar or clapboard wood siding cannot tolerate high PSI—our <100 PSI soft washing sanitizes brick and woodwork safely without gouging or paint stripping.",
        "Communities like River Run, Summers Walk, and Davidson Bay require spotless exterior house washing, bright gutter exteriors, clean stone or paver patios, and slip-free pool decks.",
        "Main Street commercial storefronts, brick sidewalks, cafes, and offices rely on low-disruption morning or overnight power washing and building washing to maintain Davidson's charming pedestrian appeal."
      ]
    },
    propertyTypesServed: [
      { title: "Historic Homes & Vintage Brick Masonry", desc: "Non-abrasive soft washing and brick cleaning that removes dark biological staining while preserving aged mortar, wood trim, and historic paint." },
      { title: "River Run & Master-Planned Estates", desc: "Comprehensive exterior house cleaning, roof algae removal, gutter brightening, and rotary concrete cleaning for driveways and walkways." },
      { title: "Patios, Pool Decks, Decks & Privacy Fences", desc: "Safe cleaning for bluestone and paver patios, concrete pool decks, cedar or composite decks, and neighborhood wood or vinyl fences." },
      { title: "Downtown Storefronts & Commercial Buildings", desc: "Building washing, awning cleaning, sidewalk pressure washing, and entryway restoration along South Main Street and Griffith Street." }
    ],
    servicesOffered: [
      { title: "Soft Washing & House Washing", href: "/services/soft-washing", desc: "Delicate low-pressure soft washing for historic wood, brick, Hardie board, and stucco homes." },
      { title: "House & Brick Cleaning", href: "/services/house-washing", desc: "Complete exterior house cleaning and gutter face brightening to remove algae, pollen, and tiger striping." },
      { title: "Roof Cleaning", href: "/services/roof-cleaning", desc: "Shingle-safe black streak, moss, and lichen removal approved by roofing manufacturers." },
      { title: "Concrete, Patio & Sidewalk Washing", href: "/services/concrete-cleaning", desc: "Stripe-free rotary cleaning for driveways, stone patios, brick walkways, and pool decks." },
      { title: "Driveway & Stain Removal", href: "/services/driveway-cleaning", desc: "Extracts motor oil, oak leaf tannins, and Carolina red clay from concrete and paver driveways." },
      { title: "Commercial Building Washing", href: "/services/commercial-pressure-washing", desc: "Storefront, sidewalk, and commercial exterior maintenance for Davidson businesses." }
    ],
    localFaqs: [
      { q: "How do you safely clean historic brick and wood siding in Davidson, NC?", a: "We never blast vintage brick or wood with high pressure. Instead, we use low-pressure soft washing (under 100 PSI) paired with biodegradable detergents that kill mold and algae spores at the root without eroding mortar or splintering wood." },
      { q: "Do you clean paver patios, stone walkways, and pool decks in River Run?", a: "Yes. We calibrate our rotary surface cleaners and detergents for bluestone, travertine, stamped concrete, and interlocking pavers so joints stay intact and surfaces become slip-resistant." },
      { q: "Can you remove black streaks from roofs and brighten exterior gutters in Davidson?", a: "Yes. Our ARMA-compliant soft wash roof cleaning removes Gloeocapsa magma black streaks and moss, and our house washing packages include exterior gutter face brightening." },
      { q: "Are your detergents safe around Davidson gardens, pets, and Lake Norman?", a: "Yes. We use biodegradable solutions and pre-soak and rinse all perimeter flowerbeds, turf, and trees before and after treatment." },
      { q: "Do you provide free estimates in Davidson (28036)?", a: "Yes! Call owner David Hudson at (704) 516-9509 or request an online quote for prompt, transparent pricing." }
    ],
    testimonial: {
      quote: "We manage 40+ properties in the Lake Norman region and Steam On Wheels is the only pressure washing crew we trust. Consistent 5-star results every time.",
      author: "James O'Connor",
      role: "Property Manager · Lake Norman & Davidson Area"
    },
    neighboringCities: [
      { name: "Huntersville", href: "/service-areas/huntersville-nc" },
      { name: "Mooresville", href: "/service-areas/mooresville-nc" },
      { name: "Cornelius", href: "/service-areas/cornelius-nc" },
      { name: "Lake Norman", href: "/service-areas/lake-norman-nc" },
      { name: "Maiden", href: "/service-areas/maiden-nc" },
      { name: "Lincoln County", href: "/service-areas/lincoln-county-nc" }
    ]
  },

  "maiden-nc": {
    slug: "/service-areas/maiden-nc",
    cityName: "Maiden, NC",
    areaType: "City",
    county: "Catawba & Lincoln Counties",
    zipCodes: ["28650"],
    h1Title: "Pressure Washing in Maiden, NC",
    metaTitle: "Pressure Washing Maiden NC | House, Roof & Concrete Cleaning | Steam On Wheels",
    metaDescription: "Reliable pressure washing in Maiden, NC (28650). Affordable soft house washing, roof cleaning, driveway & red clay concrete cleaning, deck & fence washing & commercial building washing. Call (704) 516-9509.",
    primaryKeyword: "pressure washing Maiden NC",
    secondaryKeywords: [
      "pressure washing Maiden NC",
      "pressure washing company Maiden NC",
      "house washing Maiden NC",
      "soft washing Maiden NC",
      "roof cleaning Maiden NC",
      "driveway cleaning Maiden NC",
      "concrete cleaning Maiden NC",
      "sidewalk pressure washing Maiden NC",
      "patio cleaning Maiden NC",
      "deck cleaning Maiden NC",
      "commercial pressure washing Maiden NC",
      "residential pressure washing Maiden NC",
      "exterior house cleaning Maiden NC",
      "building washing Maiden NC",
      "gutter cleaning Maiden NC",
      "fence cleaning Maiden NC",
      "brick cleaning Maiden NC",
      "pool deck cleaning Maiden NC",
      "power washing Maiden NC",
      "affordable pressure washing Maiden NC"
    ],
    heroBadge: "Maiden & US-321 Corridor Service",
    introDescription: "Steam On Wheels LLC delivers dependable, affordable residential and commercial pressure washing in Maiden, NC (28650). Located right along the Catawba–Lincoln County border, Maiden homeowners, farms, and US-321 commercial facilities rely on our owner-operated crew for gentle soft house washing, roof algae removal, red clay concrete cleaning, deck and fence washing, brick cleaning, and commercial building washing.",
    localCharacteristics: {
      headline: "Addressing Maiden's Red Clay, Rural Pollen & Humid Foothills Climate",
      points: [
        "Maiden sits along the iron-rich Piedmont clay belt between Catawba and Lincoln Counties—tracked red clay permanently stains poured concrete driveways, sidewalks, patios, and brick foundations without specialized chemical iron-oxide reduction.",
        "Heavy pine and oak pollen combined with humid summer air quickly coats vinyl siding, metal siding, porches, and exterior gutters in yellow-green mildew and cobwebs.",
        "Shaded residential roofs along East and West Main Street, Startown Road, and rural Maiden lots develop black Gloeocapsa magma streaks and moss that degrade shingles prematurely.",
        "Growing industrial parks, logistics centers, and retail storefronts along US-321 and Business 321 require high-temperature 200°F commercial power washing for loading docks, building exteriors, and dumpster pads."
      ]
    },
    propertyTypesServed: [
      { title: "Single-Family Homes & Brick Ranches", desc: "Complete exterior house washing, soft brick cleaning, gutter exterior brightening, and shingle-safe roof cleaning across Maiden neighborhoods." },
      { title: "Driveways, Patios, Sidewalks, Decks & Fences", desc: "Deep-pore concrete cleaning for red clay and oil stains, plus gentle deck, pool deck, patio, and privacy fence restoration." },
      { title: "Rural Estates, Barns & Outbuildings", desc: "Low-pressure washing for metal roofs, vinyl/metal outbuildings, concrete aprons, and long residential driveways in 28650." },
      { title: "US-321 Commercial & Industrial Properties", desc: "200°F hot-water building washing, loading dock degreasing, storefront sidewalk cleaning, and parking lot oil removal." }
    ],
    servicesOffered: [
      { title: "House Washing & Soft Washing", href: "/services/house-washing", desc: "Kills green algae, pollen, and mildew on vinyl, brick, and Hardie siding without high-pressure damage." },
      { title: "Driveway & Red Clay Removal", href: "/services/driveway-cleaning", desc: "Lifts Carolina red clay, tire scuffs, and oil leaks from concrete and asphalt driveways." },
      { title: "Roof Cleaning", href: "/services/roof-cleaning", desc: "Safe soft-wash treatment that eliminates black streaks and moss from asphalt and metal roofs." },
      { title: "Concrete, Patio & Deck Cleaning", href: "/services/concrete-cleaning", desc: "Stripe-free rotary surface cleaning for sidewalks, patios, pool decks, and masonry." },
      { title: "Commercial & Building Washing", href: "/services/commercial-pressure-washing", desc: "Hot-water power washing for Maiden storefronts, manufacturing facilities, and warehouses." },
      { title: "24/7 Emergency Dispatch", href: "/services/emergency-service", desc: "Round-the-clock spill cleanup, storm debris washing, and graffiti removal in Maiden." }
    ],
    localFaqs: [
      { q: "Do you serve all of Maiden, NC (28650) and nearby rural roads?", a: "Yes. Maiden is well within our core service territory. We serve Downtown Maiden, the US-321 corridor, Startown Road, Island Ford Road, and surrounding Catawba and Lincoln County communities." },
      { q: "Can you remove stubborn NC red clay stains from Maiden driveways and brick?", a: "Yes. Standard water blasting cannot remove iron-oxide clay stains. We apply targeted clay-lifting treatments followed by commercial rotary surface cleaning to restore concrete and brick." },
      { q: "Do you clean wood decks, vinyl fences, and metal roofs in Maiden?", a: "Yes. We adjust our pressure and biodegradable soft-wash detergents specifically for wood or composite decks, vinyl and wood fencing, and standing-seam or painted metal roofs." },
      { q: "Are your pressure washing prices affordable for Maiden homeowners?", a: "Yes. Owner David Hudson provides transparent, written estimates with zero hidden fees and bundle savings when combining house washing, roof cleaning, and driveway cleaning." },
      { q: "Are you insured for commercial building washing along US-321 in Maiden?", a: "Yes. Steam On Wheels LLC is fully licensed and carries $2,000,000 in general liability insurance, with certificates of insurance available for commercial clients." }
    ],
    testimonial: {
      quote: "Professional crew that treats your house like their own. Punctual, answered all my questions, and cleaned up everything before leaving.",
      author: "David Patel",
      role: "Homeowner · Denver & Western Piedmont Region"
    },
    neighboringCities: [
      { name: "Lincoln County", href: "/service-areas/lincoln-county-nc" },
      { name: "Lake Hickory", href: "/service-areas/lake-hickory-nc" },
      { name: "Sherrills Ford", href: "/service-areas/sherrills-ford-nc" },
      { name: "Denver", href: "/service-areas/denver-nc" },
      { name: "Statesville", href: "/service-areas/statesville-nc" },
      { name: "Mooresville", href: "/service-areas/mooresville-nc" }
    ]
  },

  "lincoln-county-nc": {
    slug: "/service-areas/lincoln-county-nc",
    cityName: "Lincoln County, NC",
    areaType: "AdministrativeArea",
    county: "Lincoln County, NC (Lincolnton, Denver, Iron Station, Vale, Pumpkin Center)",
    zipCodes: ["28037", "28092", "28080", "28168", "28016"],
    h1Title: "Pressure Washing in Lincoln County, NC",
    metaTitle: "Pressure Washing Lincoln County NC | Lincolnton & Denver Exterior Cleaning | Steam On Wheels",
    metaDescription: "Full-service pressure washing across Lincoln County, NC—Lincolnton, Denver, Iron Station & Vale. Soft house washing, roof cleaning, driveway, concrete, deck & commercial building washing. Call (704) 516-9509.",
    primaryKeyword: "pressure washing Lincoln County NC",
    secondaryKeywords: [
      "pressure washing Lincoln County NC",
      "pressure washing company Lincoln County NC",
      "house washing Lincoln County NC",
      "soft washing Lincoln County NC",
      "roof cleaning Lincoln County NC",
      "driveway cleaning Lincoln County NC",
      "concrete cleaning Lincoln County NC",
      "sidewalk pressure washing Lincoln County NC",
      "patio cleaning Lincoln County NC",
      "deck cleaning Lincoln County NC",
      "commercial pressure washing Lincoln County NC",
      "residential pressure washing Lincoln County NC",
      "exterior house cleaning Lincoln County NC",
      "building washing Lincoln County NC",
      "gutter cleaning Lincoln County NC",
      "fence cleaning Lincoln County NC",
      "brick cleaning Lincoln County NC",
      "pool deck cleaning Lincoln County NC",
      "power washing Lincoln County NC",
      "affordable pressure washing Lincoln County NC"
    ],
    heroBadge: "County-Wide Service: Lincolnton, Denver, Iron Station & Vale",
    introDescription: "Steam On Wheels LLC provides trusted residential and commercial pressure washing across all of Lincoln County, NC—including Lincolnton, Denver, Boger City, Iron Station, Pumpkin Center, and Vale. Backed by 15+ years of experience and $2,000,000 in liability coverage, we deliver gentle soft house washing, roof cleaning, red clay driveway and concrete restoration, deck and fence cleaning, and commercial building washing.",
    localCharacteristics: {
      headline: "Exterior Cleaning Built for Lincoln County Homes, Waterfronts & Businesses",
      points: [
        "From West Lake Norman shorelines in Denver (28037) to historic downtown Lincolnton (28092) and rural acreage in Vale and Iron Station, Lincoln County properties face heavy spring pollen, humid summers, and persistent iron-rich red clay soil.",
        "Well-water iron staining, clay mud on long driveways, and algae on shaded brick and vinyl homes require targeted chemical treatments rather than brute-force high pressure.",
        "Historic brick buildings around Lincolnton's Court Square and Main Street demand calibrated low-pressure soft washing and brick cleaning that preserve vintage mortar and painted facades.",
        "Commercial centers, industrial parks, and restaurants along Highway 16, Highway 73, and US-321 rely on 200°F hot-water power washing for clean storefronts, sidewalks, and grease-free dumpster enclosures."
      ]
    },
    propertyTypesServed: [
      { title: "Lincoln County Subdivision & Rural Homes", desc: "Full exterior house washing, roof black-streak removal, gutter face brightening, and brick cleaning across Lincolnton, Denver, and Iron Station." },
      { title: "Lake Norman West Shore Homes & Pool Decks", desc: "Eco-friendly soft washing for lakefront siding, composite docks, patios, decks, and slip-free pool deck cleaning." },
      { title: "Driveways, Sidewalks, Fences & Farm Outbuildings", desc: "Red clay and oil stain removal on concrete flatwork plus safe pressure/soft washing for wood and vinyl fences and metal barns." },
      { title: "Lincolnton & Hwy 16 Commercial Facilities", desc: "Commercial building washing, storefront sidewalk cleaning, drive-thru degreasing, and 24/7 emergency spill response." }
    ],
    servicesOffered: [
      { title: "House Washing & Soft Washing", href: "/services/house-washing", desc: "Safe low-pressure exterior house cleaning for vinyl, brick, Hardie board, wood, and stucco." },
      { title: "Roof Cleaning", href: "/services/roof-cleaning", desc: "ARMA-compliant soft wash roof cleaning that eliminates black streaks, moss, and lichen." },
      { title: "Concrete, Patio & Pool Deck Cleaning", href: "/services/concrete-cleaning", desc: "Uniform rotary surface cleaning for patios, sidewalks, pool decks, and walkways." },
      { title: "Driveway & Red Clay Cleaning", href: "/services/driveway-cleaning", desc: "Removes motor oil, rust, well-water stains, and Carolina red clay from driveways." },
      { title: "Commercial Building Washing", href: "/services/commercial-pressure-washing", desc: "After-hours hot-water power washing for Lincoln County retail, offices, and industrial parks." },
      { title: "24/7 Emergency Cleanup", href: "/services/emergency-service", desc: "Immediate mobile rig dispatch with onboard water tanks anywhere in Lincoln County." }
    ],
    localFaqs: [
      { q: "Which towns and communities in Lincoln County, NC do you service?", a: "We cover all of Lincoln County including Lincolnton, Denver, Westport, Sailview, Iron Station, Boger City, Pumpkin Center, Crouse, and Vale." },
      { q: "Do you bring your own water supply for rural Lincoln County homes on wells?", a: "Yes. Our commercial rigs carry onboard water buffer tanks and high-efficiency pumps, allowing us to work safely on rural properties and commercial sites with limited spigot flow." },
      { q: "Can you clean historic brick storefronts in downtown Lincolnton without damaging mortar?", a: "Yes. We use low-pressure soft washing and specialized masonry detergents calibrated specifically for older brick and lime mortar." },
      { q: "Do you clean decks, fences, patios, and gutters as part of a residential visit?", a: "Yes. Homeowners across Lincoln County routinely bundle house washing with deck cleaning, fence cleaning, patio washing, driveway cleaning, and exterior gutter brightening." },
      { q: "How much does pressure washing cost in Lincoln County, NC?", a: "Every estimate is free and customized based on square footage and surface types, with transparent upfront pricing and multi-service bundle discounts. Call (704) 516-9509 for a quote." }
    ],
    testimonial: {
      quote: "We hired them for a full estate wash: roof, siding, fence, and driveway. Exceptional thoroughness and absolute professional grade machinery.",
      author: "Thomas D.",
      role: "Property Owner · Lake Norman & Lincoln County Region"
    },
    neighboringCities: [
      { name: "Denver", href: "/service-areas/denver-nc" },
      { name: "Maiden", href: "/service-areas/maiden-nc" },
      { name: "Huntersville", href: "/service-areas/huntersville-nc" },
      { name: "Davidson", href: "/service-areas/davidson-nc" },
      { name: "Lake Norman", href: "/service-areas/lake-norman-nc" },
      { name: "Mooresville", href: "/service-areas/mooresville-nc" }
    ]
  },

  "denver-nc": {
    slug: "/service-areas/denver-nc",
    cityName: "Denver, NC",
    county: "Lincoln County",
    zipCodes: ["28037"],
    h1Title: "Pressure Washing in Denver, NC",
    metaTitle: "Pressure Washing Denver NC | Steam On Wheels",
    metaDescription: "Top-rated pressure washing, soft house washing, roof cleaning & boat dock cleaning in Denver, NC & West Lake Norman. Call (704) 516-9509.",
    primaryKeyword: "pressure washing Denver NC",
    secondaryKeywords: [
      "pressure washing Denver NC",
      "house washing Denver NC",
      "roof cleaning Denver NC",
      "power washing Denver NC",
      "soft washing Denver NC",
      "concrete cleaning Denver NC",
      "commercial pressure washing Denver NC"
    ],
    heroBadge: "Denver & West Lake Norman Specialists",
    introDescription: "Steam On Wheels delivers top-quality pressure washing, soft roof cleaning, house washing, and dock washing for waterfront homes, Highway 16 subdivisions, and commercial properties in Denver, NC and across West Lake Norman.",
    localCharacteristics: {
      headline: "Denver & West Lake Norman Climate & Exterior Maintenance Factors",
      points: [
        "Denver's rapid growth along Highway 16 and the Lake Norman shoreline brings a mix of new construction red clay dust and persistent lakeside moisture.",
        "West-facing waterfront properties receive intense afternoon sun combined with lake humidity, baking algae and atmospheric dust into siding and roofing materials.",
        "Boat docks, seawalls, and shoreline decks in Denver neighborhoods like Sailview, Westport, and Verdict Ridge frequently develop slick green algae that creates safety hazards for families.",
        "Strict HOA cleanliness standards across Denver subdivisions require spotless vinyl, Hardie board, brick siding, and bright driveways year-round."
      ]
    },
    propertyTypesServed: [
      { title: "Lakefront Homes & Docks", desc: "Gentle soft washing for lakeside multi-level residences, cedar decks, and composite boat docks." },
      { title: "Highway 16 New Subdivisions", desc: "Post-construction red clay removal and exterior siding brightening for Sailview, Westport, and Verdict Ridge." },
      { title: "Local Commercial Properties", desc: "Storefront washing, dumpster pad sanitization, and parking lot concrete degreasing along the NC-16 & NC-73 Denver business corridor." }
    ],
    servicesOffered: [
      { title: "Soft Wash House Washing", href: "/services/house-washing", desc: "Gentle low-pressure cleaning for vinyl, Hardie board, stucco, and stone facades." },
      { title: "Roof Cleaning", href: "/services/roof-cleaning", desc: "Safe chemical eradication of black algae streaks (Gloeocapsa magma) from shingles." },
      { title: "Concrete & Dock Washing", href: "/services/concrete-cleaning", desc: "Removes slippery algae and NC red clay from driveways, patios, and dock surfaces." },
      { title: "Commercial Pressure Washing", href: "/services/commercial-pressure-washing", desc: "Hot-water storefront, sidewalk, and dumpster pad degreasing for Denver businesses." }
    ],
    localFaqs: [
      { q: "Do you service all areas of Denver, NC?", a: "Yes, we service all of Denver, Sailview, Westport, Verdict Ridge, Cowans Ford, and throughout eastern Lincoln County." },
      { q: "Can you clean composite Trex decking and boat docks in Denver?", a: "Yes, we use specialized low-pressure soft wash detergents that sanitize composite decking and shoreline docks without scratching, splintering, or harming Lake Norman water." },
      { q: "How do you remove red clay stains on Denver driveways?", a: "Our specialized iron-oxide reduction treatments combined with commercial rotary surface cleaners lift stubborn Carolina red clay without etching concrete." }
    ],
    neighboringCities: [
      { name: "Lake Norman", href: "/service-areas/lake-norman-nc" },
      { name: "Lake Hickory", href: "/service-areas/lake-hickory-nc" },
      { name: "Sherrills Ford", href: "/service-areas/sherrills-ford-nc" },
      { name: "Huntersville", href: "/service-areas/huntersville-nc" },
      { name: "Mooresville", href: "/service-areas/mooresville-nc" }
    ]
  },

  "lake-norman-nc": {
    slug: "/service-areas/lake-norman-nc",
    cityName: "Lake Norman, NC",
    areaType: "Place",
    county: "Regional Lake Norman Area (Lincoln, Catawba, Iredell, Mecklenburg)",
    zipCodes: ["28037", "28673", "28117", "28031", "28036", "28078"],
    h1Title: "Pressure Washing in Lake Norman, NC",
    metaTitle: "Pressure Washing Lake Norman NC | Steam On Wheels",
    metaDescription: "Lake Norman's premier pressure washing & soft roof cleaning company. Safe house washing, dock washing & concrete cleaning. Call (704) 516-9509.",
    primaryKeyword: "pressure washing Lake Norman NC",
    secondaryKeywords: [
      "power washing Lake Norman NC",
      "house washing Lake Norman NC",
      "roof cleaning Lake Norman NC",
      "soft washing Lake Norman NC",
      "concrete cleaning Lake Norman NC",
      "commercial pressure washing Lake Norman NC",
      "exterior cleaning Lake Norman NC"
    ],
    heroBadge: "Lakefront Cleaning Specialists",
    introDescription: "Steam On Wheels delivers customized exterior pressure washing and gentle soft washing solutions for lakefront residences, estates, docks, and commercial businesses surrounding Lake Norman, North Carolina.",
    localCharacteristics: {
      headline: "The Unique Micro-Climate Challenges of Lake Norman Properties",
      points: [
        "Shoreline moisture, morning mist, and lake humidity accelerate the growth of green algae, black mildew, and aquatic spider webbing on siding, overhangs, and boat docks.",
        "Waterfront homes feature high-end building materials—such as Brazilian hardwood decking, composite Trex docks, painted brick, and architectural shingles—that require delicate soft washing rather than high-pressure blasting.",
        "Environmental stewardship is critical around Lake Norman: our 100% biodegradable cleansers and plant-safe protocols protect local waterways and shoreline ecology.",
        "Frequent pollen dusting and atmospheric lake fallout leave film deposits on lakeside windows, patio glass railings, and screened porches."
      ]
    },
    propertyTypesServed: [
      { title: "Custom Lakefront Residences", desc: "Non-destructive soft washing for multi-story estates, cedar shake accents, stucco, and lakeside outdoor kitchens." },
      { title: "Boat Docks, Piers & Gazebos", desc: "Algae, spider nest, and mildew removal from aluminum, composite, and treated wood boat docks without water contamination." },
      { title: "Lakeside Marinas & Commercial Venues", desc: "Commercial pressure washing for boat clubs, waterfront dining patios, marina boardwalks, and rental facilities." },
      { title: "HOA Communities & Townhome Enclaves", desc: "Multi-unit exterior maintenance programs for lakeside townhomes, condominiums, and clubhouse amenities." }
    ],
    servicesOffered: [
      { title: "Soft Wash House Washing", href: "/services/house-washing", desc: "Gentle sanitization of siding, brick, and stucco without risk of water intrusion." },
      { title: "Roof Algae Removal", href: "/services/roof-cleaning", desc: "Eliminates dark streaks on architectural shingles, preserving roof cooling efficiency." },
      { title: "Concrete & Paver Cleaning", href: "/services/concrete-cleaning", desc: "Rotary washing of lakeside stone patios, pool decks, and entry driveways." },
      { title: "Commercial Exterior Washing", href: "/services/commercial-pressure-washing", desc: "Keeps Lake Norman commercial and hospitality venues looking pristine." },
      { title: "24/7 Emergency Dispatch", href: "/services/emergency-service", desc: "Fast exterior cleanup for storm debris, spills, or urgent event prep." }
    ],
    localFaqs: [
      { q: "Is your cleaning solution safe for Lake Norman water?", a: "Yes. We use eco-friendly, biodegradable surfactants and adhere strictly to environmentally responsible cleaning protocols to protect the lake ecosystem." },
      { q: "Do you clean boat docks and piers on Lake Norman?", a: "Yes. We clean boat docks, piers, seawalls, and gazebos, removing slippery green algae, spider webs, and bird droppings safely." },
      { q: "How often should Lake Norman homes be washed?", a: "Due to persistent shoreline humidity, we recommend annual house washing and bi-annual dock cleaning to keep mildew and algae under control." },
      { q: "Can you wash multi-story lake homes with high rooflines?", a: "Yes. Our commercial soft-wash systems can reach up to 4 stories safely from the ground, minimizing ladder use and protecting your roofing and gutters." }
    ],
    neighboringCities: [
      { name: "Denver", href: "/service-areas/denver-nc" },
      { name: "Lake Hickory", href: "/service-areas/lake-hickory-nc" },
      { name: "Sherrills Ford", href: "/service-areas/sherrills-ford-nc" },
      { name: "Cornelius", href: "/service-areas/cornelius-nc" },
      { name: "Davidson", href: "/service-areas/davidson-nc" },
      { name: "Mooresville", href: "/service-areas/mooresville-nc" }
    ]
  },

  "lake-hickory-nc": {
    slug: "/service-areas/lake-hickory-nc",
    cityName: "Lake Hickory, NC",
    areaType: "Place",
    county: "Catawba, Alexander & Caldwell Counties",
    zipCodes: ["28601", "28603", "28638", "28681"],
    h1Title: "Pressure Washing in Lake Hickory, NC",
    metaTitle: "Pressure Washing Lake Hickory NC | Steam On Wheels",
    metaDescription: "Premier pressure washing, soft house washing, roof cleaning & dock washing in Lake Hickory & Hickory, NC. Safe, licensed & insured. Call (704) 516-9509.",
    primaryKeyword: "pressure washing Lake Hickory NC",
    secondaryKeywords: [
      "pressure washing Lake Hickory NC",
      "pressure washing Hickory NC",
      "house washing Lake Hickory NC",
      "roof cleaning Lake Hickory NC",
      "boat dock cleaning Lake Hickory NC",
      "soft washing Hickory NC",
      "concrete cleaning Hickory NC"
    ],
    heroBadge: "Lake Hickory & Catawba Valley Specialists",
    introDescription: "Steam On Wheels delivers premier residential and commercial pressure washing, soft wash house cleaning, shingle-safe roof restoration, and waterfront dock washing for homeowners and businesses across Lake Hickory, Viewmont, Bethlehem, and Greater Hickory, NC.",
    localCharacteristics: {
      headline: "Why Lake Hickory Waterfront & Foothills Properties Need Specialized Care",
      points: [
        "Catawba River valley humidity and cool evening lake air along Lake Hickory coves accelerate heavy green algae, black mildew, and lichen growth on shaded siding, decks, and boat houses.",
        "Foothills tree canopies across Viewmont, Bethlehem, and Granite Falls drop heavy oak tannins, pine needles, and spring yellow pollen that stain driveways, stone walkways, and roofs.",
        "Gloeocapsa magma cyanobacteria thrives on Lake Hickory residential roofs, creating dark black streaks that shorten shingle lifespan and raise summer cooling costs.",
        "High-value lakefront stone, cedar accents, Hardie board, and composite boat docks require calibrated low-pressure soft washing and biodegradable cleansers to protect shoreline water quality."
      ]
    },
    propertyTypesServed: [
      { title: "Lake Hickory Waterfront Homes & Boathouses", desc: "Gentle low-pressure soft washing for multi-level lakeside homes, boat houses, piers, and outdoor lakeside living areas." },
      { title: "Hickory, Viewmont & Bethlehem Neighborhoods", desc: "Complete house washing, roof black-streak removal, and concrete driveway brightening for single-family homes." },
      { title: "Commercial Storefronts & Industrial Parks", desc: "Hot-water degreasing, sidewalk gum removal, and warehouse facade washing across Hickory and US-321 / I-40 corridors." },
      { title: "HOA Communities & Multi-Family Properties", desc: "Scheduled exterior cleaning for townhomes, condominiums, and community clubhouses around Lake Hickory." }
    ],
    servicesOffered: [
      { title: "Soft Wash House Washing", href: "/services/house-washing", desc: "Eliminates green algae, cobwebs, and pollen from vinyl, brick, stone, and Hardie board siding." },
      { title: "Roof Cleaning", href: "/services/roof-cleaning", desc: "ARMA-approved soft washing that safely eradicates black algae streaks and moss." },
      { title: "Concrete & Driveway Cleaning", href: "/services/concrete-cleaning", desc: "Rotary surface cleaning for driveways, pool decks, retaining walls, and stone patios." },
      { title: "Commercial Pressure Washing", href: "/services/commercial-pressure-washing", desc: "200°F hot-water washing for Hickory storefronts, restaurants, and dumpster pads." },
      { title: "24/7 Emergency Service", href: "/services/emergency-service", desc: "Rapid response for commercial spills, graffiti removal, and storm debris cleanup." }
    ],
    localFaqs: [
      { q: "Do you serve both the Catawba and Alexander County sides of Lake Hickory?", a: "Yes! Lake Hickory is well within our 50-mile service radius. We serve Viewmont, Hickory, Bethlehem, Taylorsville Road, Granite Falls, and all Lake Hickory shoreline communities." },
      { q: "Are your soft washing solutions safe for Lake Hickory docks and shoreline plants?", a: "Yes. We use biodegradable detergents and follow strict plant pre-soaking and rinsing protocols to protect waterfront landscaping and the Lake Hickory ecosystem." },
      { q: "Can you remove red clay and tree leaf stains from Hickory driveways?", a: "Yes. Our specialized stain treatments and 4,000 PSI commercial rotary surface cleaners lift stubborn Carolina red clay, oak tannin stains, and motor oil without striping concrete." },
      { q: "How do I schedule a free estimate in Lake Hickory or Hickory, NC?", a: "Call owner David Hudson directly at (704) 516-9509 or submit our online Free Estimate form for fast, transparent pricing with zero hidden fees." }
    ],
    neighboringCities: [
      { name: "Denver", href: "/service-areas/denver-nc" },
      { name: "Lake Norman", href: "/service-areas/lake-norman-nc" },
      { name: "Sherrills Ford", href: "/service-areas/sherrills-ford-nc" },
      { name: "Statesville", href: "/service-areas/statesville-nc" },
      { name: "Mooresville", href: "/service-areas/mooresville-nc" }
    ]
  },

  "mooresville-nc": {
    slug: "/service-areas/mooresville-nc",
    cityName: "Mooresville, NC",
    county: "Iredell County",
    zipCodes: ["28115", "28117"],
    h1Title: "Pressure Washing in Mooresville, NC",
    metaTitle: "Pressure Washing Mooresville NC | Steam On Wheels",
    metaDescription: "Top-rated pressure washing, soft roof washing, house washing & concrete cleaning in Mooresville, NC. Local, licensed & insured. Call (704) 516-9509.",
    primaryKeyword: "pressure washing Mooresville NC",
    secondaryKeywords: [
      "power washing Mooresville NC",
      "house washing Mooresville NC",
      "roof cleaning Mooresville NC",
      "concrete cleaning Mooresville NC",
      "commercial pressure washing Mooresville NC",
      "soft washing Mooresville NC",
      "exterior cleaning Mooresville NC"
    ],
    heroBadge: "Mooresville Headquarters & Local Team",
    introDescription: "Steam On Wheels is proudly based in Mooresville, NC, providing showroom-grade pressure washing, soft roof cleaning, house washing, and concrete degreasing across residential neighborhoods and commercial centers throughout Race City USA.",
    localCharacteristics: {
      headline: "Why Mooresville Properties Face Persistent Exterior Grime",
      points: [
        "Proximity to Lake Norman and dense tree canopies in communities like The Point, Curtis Pond, and Morrison Plantation create high humidity levels that foster rapid green algae and Gloeocapsa magma black streak growth on roofs and siding.",
        "Heavy seasonal yellow pine pollen in spring adheres tightly to vinyl, brick, and window frames, creating a sticky base that accelerates mildew growth.",
        "Mooresville's native red clay soil easily transfers onto poured concrete driveways and walkways, creating stubborn orange-red iron stains that standard hose water cannot remove.",
        "Strict HOA architectural guidelines across Mooresville subdivisions require spotless, algae-free siding and clean driveways to avoid violation notices."
      ]
    },
    propertyTypesServed: [
      { title: "Lakefront & Waterfront Estates", desc: "Specialized low-pressure soft washing for luxury lake homes along Lake Norman coves, docks, and outdoor entertainment patios." },
      { title: "Subdivision Single-Family Homes", desc: "Comprehensive house, roof, and driveway washing tailored to meet and exceed Mooresville HOA cleanliness standards." },
      { title: "Commercial Storefronts & Plazas", desc: "Hot-water degreasing, gum removal, and sidewalk brightening for retail locations along Highway 150, River Highway, and Downtown Mooresville." },
      { title: "Motorsports & Industrial Facilities", desc: "Heavy equipment tire mark removal, warehouse bay washing, and dumpster pad sanitation for Mooresville's industrial parks." }
    ],
    servicesOffered: [
      { title: "House Washing", href: "/services/house-washing", desc: "Gentle soft washing for vinyl, brick, Hardie board, and stucco sidings." },
      { title: "Roof Cleaning", href: "/services/roof-cleaning", desc: "Shingle-safe black streak and moss removal without pressure damage." },
      { title: "Concrete & Driveway Cleaning", href: "/services/concrete-cleaning", desc: "Deep extraction of oil stains, red clay, and slippery algae from flatwork." },
      { title: "Commercial Pressure Washing", href: "/services/commercial-pressure-washing", desc: "Hot-water washing for storefronts, shopping plazas, and dumpster pads." },
      { title: "24/7 Emergency Service", href: "/services/emergency-service", desc: "Immediate dispatch for urgent commercial spills, graffiti, or storm debris." }
    ],
    localFaqs: [
      { q: "Where is Steam On Wheels located in Mooresville?", a: "Our headquarters is located at 107 Kase Ct, Mooresville, NC 28115. We dispatch directly across all Mooresville neighborhoods, including zip codes 28115 and 28117." },
      { q: "How quickly can you provide pressure washing in Mooresville?", a: "Because we are locally based in Mooresville, we often provide same-day or next-day on-site estimates and fast scheduling, plus 24/7 emergency dispatch for urgent situations." },
      { q: "Are your cleaning methods safe for my Mooresville landscaping?", a: "Yes. We thoroughly pre-soak and rinse all surrounding grass, shrubs, and garden beds before and after applying our biodegradable, eco-friendly detergents." },
      { q: "Do you clean commercial properties in Mooresville?", a: "Yes, we clean storefronts, restaurants, office buildings, automotive shops, and industrial warehouses throughout Mooresville and along the Highway 150 commercial corridor." }
    ],
    testimonial: {
      quote: "Absolutely incredible. Our 15-year-old driveway and brick siding look brand new. Punctual, professional, and very respectful of our garden.",
      author: "Sarah Mitchell",
      role: "Homeowner · Mooresville, NC"
    },
    neighboringCities: [
      { name: "Huntersville", href: "/service-areas/huntersville-nc" },
      { name: "Davidson", href: "/service-areas/davidson-nc" },
      { name: "Lake Norman", href: "/service-areas/lake-norman-nc" },
      { name: "Troutman", href: "/service-areas/troutman-nc" },
      { name: "Cornelius", href: "/service-areas/cornelius-nc" },
      { name: "Statesville", href: "/service-areas/statesville-nc" }
    ]
  },

  "troutman-nc": {
    slug: "/service-areas/troutman-nc",
    cityName: "Troutman, NC",
    county: "Iredell County",
    zipCodes: ["28166"],
    h1Title: "Pressure Washing in Troutman, NC",
    metaTitle: "Pressure Washing Troutman NC | Steam On Wheels",
    metaDescription: "Professional pressure washing, soft house washing, roof cleaning & concrete cleaning in Troutman, NC. Licensed & insured. Call David Hudson: (704) 516-9509.",
    primaryKeyword: "pressure washing Troutman NC",
    secondaryKeywords: [
      "house washing Troutman NC",
      "roof cleaning Troutman NC",
      "power washing Troutman NC",
      "concrete cleaning Troutman NC",
      "driveway cleaning Troutman NC"
    ],
    heroBadge: "Troutman & North Iredell Service",
    introDescription: "Steam On Wheels provides comprehensive pressure washing and gentle soft washing services for homeowners and businesses in Troutman, NC, from newly constructed subdivisions to established rural properties near Lake Norman State Park.",
    localCharacteristics: {
      headline: "Troutman's Growing Residential & Rural Exterior Needs",
      points: [
        "Rapid new home development in Troutman creates heavy red clay dust and construction runoff that stains fresh concrete driveways, sidewalks, and vinyl siding.",
        "Proximity to heavily wooded areas and Lake Norman State Park creates high spore counts that deposit organic green mildew onto north-facing walls.",
        "Well-water mineral content and red clay transfer in rural Troutman require specialized chemical treatments to prevent permanent concrete discoloration."
      ]
    },
    propertyTypesServed: [
      { title: "New Subdivision Homes", desc: "Post-construction cleanup and annual soft washing for Troutman's expanding residential neighborhoods." },
      { title: "Rural & Farmhouse Properties", desc: "Cleaning for metal roofs, large concrete pads, pole barns, and extended gravel/concrete driveways." },
      { title: "Local Commercial Facilities", desc: "Storefront washing, concrete cleaning, and dumpster area degreasing for Troutman businesses." }
    ],
    servicesOffered: [
      { title: "House Washing", href: "/services/house-washing", desc: "Low-pressure siding wash that eliminates red clay dust and green algae." },
      { title: "Driveway Cleaning", href: "/services/driveway-cleaning", desc: "Specialized red clay and oil stain removal from concrete driveways." },
      { title: "Roof Washing", href: "/services/roof-cleaning", desc: "Gentle soft wash treatment that removes dark shingle streaks." }
    ],
    localFaqs: [
      { q: "Can you remove red clay stains from my new Troutman driveway?", a: "Yes. We use specialized acid-based clay lifters that dissolve iron oxide stains, restoring concrete brightness." },
      { q: "Do you service rural properties near Lake Norman State Park?", a: "Yes, we regularly service properties throughout Troutman, Shepherds, and surrounding rural Iredell County." }
    ],
    neighboringCities: [
      { name: "Mooresville", href: "/service-areas/mooresville-nc" },
      { name: "Statesville", href: "/service-areas/statesville-nc" },
      { name: "Lake Norman", href: "/service-areas/lake-norman-nc" }
    ]
  },

  "statesville-nc": {
    slug: "/service-areas/statesville-nc",
    cityName: "Statesville, NC",
    county: "Iredell County",
    zipCodes: ["28625", "28677"],
    h1Title: "Pressure Washing in Statesville, NC",
    metaTitle: "Pressure Washing Statesville NC | Steam On Wheels",
    metaDescription: "Top-rated pressure washing, historic brick soft washing, roof cleaning & commercial cleaning in Statesville, NC. Licensed & insured. Call (704) 516-9509.",
    primaryKeyword: "pressure washing Statesville NC",
    secondaryKeywords: [
      "house washing Statesville NC",
      "roof cleaning Statesville NC",
      "commercial pressure washing Statesville NC",
      "power washing Statesville NC",
      "concrete cleaning Statesville NC"
    ],
    heroBadge: "Statesville Residential & Commercial",
    introDescription: "Steam On Wheels delivers professional pressure washing, historic architectural soft washing, and industrial cleaning across Statesville, NC, serving historic downtown districts, modern subdivisions, and logistics hubs along I-40 and I-77.",
    localCharacteristics: {
      headline: "Historic Architecture & Industrial Logistics Demands in Statesville",
      points: [
        "Historic homes in Statesville feature delicate brickwork, aged mortar, and painted wood trim that must be cleaned using gentle soft washing to prevent structural damage.",
        "Major commercial distribution centers and manufacturing plants along I-40 and I-77 accumulate diesel soot, heavy tire marks, and oil slicks on loading docks and parking lots.",
        "Seasonal pollen, mold, and humidity affect both residential neighborhoods and commercial plazas throughout northern Iredell County."
      ]
    },
    propertyTypesServed: [
      { title: "Historic District Homes", desc: "Non-destructive low-pressure soft washing for century-old brick, stone, and wood architecture." },
      { title: "Industrial Warehouses & Distribution Hubs", desc: "Commercial hot-water power washing for loading docks, concrete pads, and fleet bays." },
      { title: "Retail & Dining Plazas", desc: "High-temperature degreasing for dumpster pads, drive-thrus, and pedestrian walkways." }
    ],
    servicesOffered: [
      { title: "Commercial Pressure Washing", href: "/services/commercial-pressure-washing", desc: "Heavy-duty cleaning for logistics centers, storefronts, and parking areas." },
      { title: "House Washing", href: "/services/house-washing", desc: "Gentle soft washing for vinyl, brick, and historic wood facades." },
      { title: "Concrete Cleaning", href: "/services/concrete-cleaning", desc: "Deep extraction of oil, diesel stains, and algae from flatwork." }
    ],
    localFaqs: [
      { q: "Is soft washing safe for historic brick homes in Statesville?", a: "Yes. We use low-pressure chemical cleaning (under 100 PSI) that will not pit vintage brick or erode delicate historic mortar." },
      { q: "Do you offer industrial pressure washing for Statesville warehouses?", a: "Yes, we operate commercial hot-water pressure washing rigs capable of handling expansive warehouse pads and loading docks." }
    ],
    neighboringCities: [
      { name: "Mooresville", href: "/service-areas/mooresville-nc" },
      { name: "Troutman", href: "/service-areas/troutman-nc" },
      { name: "Hickory", href: "/services" }
    ]
  },

  "cornelius-nc": {
    slug: "/service-areas/cornelius-nc",
    cityName: "Cornelius, NC",
    county: "Mecklenburg County",
    zipCodes: ["28031"],
    h1Title: "Pressure Washing in Cornelius, NC",
    metaTitle: "Pressure Washing Cornelius NC | Steam On Wheels",
    metaDescription: "Premier pressure washing, soft house washing, roof cleaning & concrete degreasing in Cornelius, NC. The Peninsula & Jetton Park areas. Call (704) 516-9509.",
    primaryKeyword: "pressure washing Cornelius NC",
    secondaryKeywords: [
      "house washing Cornelius NC",
      "roof cleaning Cornelius NC",
      "power washing Cornelius NC",
      "soft washing Cornelius NC",
      "concrete cleaning Cornelius NC",
      "commercial pressure washing Cornelius NC"
    ],
    heroBadge: "The Peninsula & Cornelius Specialist",
    introDescription: "Steam On Wheels provides exceptional exterior cleaning, soft wash house washing, and shingle-safe roof restoration for high-end waterfront estates, golf communities, and commercial districts in Cornelius, NC.",
    localCharacteristics: {
      headline: "Preserving Luxury Properties Along Cornelius Waterfronts",
      points: [
        "Properties in The Peninsula, Jetton Road, and Ramsey Creek areas experience constant lakefront moisture and morning fog, leading to accelerated green algae growth on stucco, brick, and Hardie board.",
        "Cornelius HOAs enforce strict architectural and exterior cleanliness standards requiring clean, streak-free roofs, pristine siding, and bright concrete flatwork.",
        "Our soft washing process protects custom paint, architectural stone, and delicate landscaping while delivering 100% spore eradication."
      ]
    },
    propertyTypesServed: [
      { title: "Waterfront Luxury Estates", desc: "High-end soft washing for stucco, painted brick, cedar trim, and expansive lakeside stone patios." },
      { title: "HOA Master-Planned Communities", desc: "Full-service house, roof, and driveway cleaning to keep properties in pristine HOA compliance." },
      { title: "Retail Centers & Dining Patios", desc: "Commercial pressure washing along Catawba Avenue and Torrence Chapel Road." }
    ],
    servicesOffered: [
      { title: "Soft Wash House Washing", href: "/services/house-washing", desc: "Low-pressure gentle wash for luxury siding, stucco, and brickwork." },
      { title: "Roof Soft Washing", href: "/services/roof-cleaning", desc: "Eliminates unsightly black streaks on architectural shingles." },
      { title: "Patio & Concrete Cleaning", href: "/services/concrete-cleaning", desc: "Rotary surface cleaning for stone patios, pool decks, and driveways." }
    ],
    localFaqs: [
      { q: "Are your cleaning products safe for pet owners in Cornelius?", a: "Yes. All of our cleaning solutions are eco-friendly and biodegradable, ensuring complete safety for pets and children once dry." },
      { q: "Can you clean multi-story lakefront homes in The Peninsula?", a: "Yes. Our commercial soft-wash equipment can spray up to 4 stories safely from the ground without walking on delicate roofs or damaging landscaping." }
    ],
    neighboringCities: [
      { name: "Davidson", href: "/service-areas/davidson-nc" },
      { name: "Huntersville", href: "/service-areas/huntersville-nc" },
      { name: "Mooresville", href: "/service-areas/mooresville-nc" },
      { name: "Lake Norman", href: "/service-areas/lake-norman-nc" }
    ]
  },

  "sherrills-ford-nc": {
    slug: "/service-areas/sherrills-ford-nc",
    cityName: "Sherrills Ford, NC",
    county: "Catawba County",
    zipCodes: ["28673"],
    h1Title: "Pressure Washing in Sherrills Ford, NC",
    metaTitle: "Pressure Washing Sherrills Ford NC | Steam On Wheels",
    metaDescription: "Professional pressure washing, soft house washing, roof cleaning & dock cleaning in Sherrills Ford, NC. Catawba County. Call (704) 516-9509.",
    primaryKeyword: "pressure washing Sherrills Ford NC",
    secondaryKeywords: [
      "house washing Sherrills Ford NC",
      "roof cleaning Sherrills Ford NC",
      "power washing Sherrills Ford NC",
      "soft washing Sherrills Ford NC",
      "concrete cleaning Sherrills Ford NC"
    ],
    heroBadge: "Sherrills Ford & Mountain Creek",
    introDescription: "Steam On Wheels provides expert pressure washing and gentle soft washing for residential waterfront estates, new construction communities, and commercial centers in Sherrills Ford and Terrell, NC.",
    localCharacteristics: {
      headline: "Sherrills Ford's Boom in Waterfront Living",
      points: [
        "Rapid lakeside residential expansion in Sherrills Ford requires post-construction washdowns to remove red clay sediment, masonry dust, and paint overspray.",
        "Deep water coves along Mountain Creek and Lake Norman foster heavy aquatic insect webbing, spider nests, and green algae on soffits and siding.",
        "Architectural shingle roofs in Sherrills Ford quickly develop black algae streaks from nearby lake moisture and tree cover."
      ]
    },
    propertyTypesServed: [
      { title: "Lakeside New Construction", desc: "Initial move-in exterior washdowns and ongoing seasonal maintenance for new custom builds." },
      { title: "Waterfront Estates & Private Piers", desc: "Low-pressure soft washing for multi-tier decks, gazebos, and boat houses." },
      { title: "Local Retail & Commercial Hubs", desc: "Exterior cleaning for commercial plazas and dining establishments along NC-150." }
    ],
    servicesOffered: [
      { title: "House Washing", href: "/services/house-washing", desc: "Low-pressure soft washing that eliminates green algae, dust, and spider webs." },
      { title: "Roof Washing", href: "/services/roof-cleaning", desc: "Shingle-safe algaecide treatment that restores roof brightness." },
      { title: "Concrete Driveway Cleaning", href: "/services/driveway-cleaning", desc: "Deep extraction of red clay stains and oil deposits." }
    ],
    localFaqs: [
      { q: "Do you service properties in Terrell and Sherrills Ford?", a: "Yes, we regularly service properties throughout Sherrills Ford, Terrell, and southeastern Catawba County." },
      { q: "How do you remove spider webs from high second-story peaks?", a: "Our specialized soft-wash application and rinse systems safely clear spider webs, insect nests, and dirt from multi-story roof peaks." }
    ],
    neighboringCities: [
      { name: "Denver", href: "/service-areas/denver-nc" },
      { name: "Lake Norman", href: "/service-areas/lake-norman-nc" },
      { name: "Lake Hickory", href: "/service-areas/lake-hickory-nc" },
      { name: "Mooresville", href: "/service-areas/mooresville-nc" }
    ]
  },

  "mount-mourne-nc": {
    slug: "/service-areas/mount-mourne-nc",
    cityName: "Mount Mourne, NC",
    county: "Iredell County",
    zipCodes: ["28123"],
    h1Title: "Pressure Washing in Mount Mourne, NC",
    metaTitle: "Pressure Washing Mount Mourne NC | Steam On Wheels",
    metaDescription: "Expert pressure washing, soft house washing, roof cleaning & concrete cleaning in Mount Mourne, NC. Local, licensed & insured. Call (704) 516-9509.",
    primaryKeyword: "pressure washing Mount Mourne NC",
    secondaryKeywords: [
      "house washing Mount Mourne NC",
      "roof cleaning Mount Mourne NC",
      "power washing Mount Mourne NC",
      "concrete cleaning Mount Mourne NC",
      "soft washing Mount Mourne NC"
    ],
    heroBadge: "Mount Mourne & South Iredell",
    introDescription: "Steam On Wheels offers high-quality pressure washing, soft wash house cleaning, and roof restoration for residences, estates, and local businesses in Mount Mourne, NC, located between Mooresville and Davidson.",
    localCharacteristics: {
      headline: "Exterior Maintenance Across Mount Mourne Neighborhoods",
      points: [
        "Situated immediately adjacent to Lake Norman and major commuter routes, Mount Mourne properties experience a mix of lake humidity and road dust.",
        "Heavy tree cover in established Mount Mourne properties accelerates moss growth on shingles and slippery black mold on concrete driveways.",
        "Local homeowners trust our owner-operated service for meticulous attention to detail and zero high-pressure damage."
      ]
    },
    propertyTypesServed: [
      { title: "Residential Single-Family Homes", desc: "Annual siding soft washing, gutter face brightening, and driveway degreasing." },
      { title: "Estate Properties", desc: "Comprehensive cleaning for large concrete driveways, stone retaining walls, and outdoor patios." },
      { title: "Local Commercial Facilities", desc: "Storefront and concrete walkway maintenance along the Highway 115 corridor." }
    ],
    servicesOffered: [
      { title: "House Washing", href: "/services/house-washing", desc: "Gentle soft washing for vinyl, brick, and fiber cement siding." },
      { title: "Roof Cleaning", href: "/services/roof-cleaning", desc: "Eliminates black algae streaks without shingle granule loss." },
      { title: "Concrete Cleaning", href: "/services/concrete-cleaning", desc: "Restores bright, clean concrete surfaces on driveways and walkways." }
    ],
    localFaqs: [
      { q: "How close is your team to Mount Mourne?", a: "Our headquarters is right here in southern Iredell County, just minutes from Mount Mourne, allowing us to provide rapid scheduling and estimates." },
      { q: "Are you fully licensed and insured for Mount Mourne properties?", a: "Yes, Steam On Wheels carries complete $2,000,000 general liability insurance coverage." }
    ],
    neighboringCities: [
      { name: "Mooresville", href: "/service-areas/mooresville-nc" },
      { name: "Davidson", href: "/service-areas/davidson-nc" },
      { name: "Cornelius", href: "/service-areas/cornelius-nc" },
      { name: "Lake Norman", href: "/service-areas/lake-norman-nc" }
    ]
  }
};
