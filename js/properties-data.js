const exterior = 'assets/property-exterior.jpg';
const kitchen = 'assets/property-kitchen.jpg';
const bedroom = 'assets/property-bedroom.jpg';
const bathroomImg = 'assets/property-bathroom2.jpg';
const living = 'assets/property-living.jpg';
const floorplan = 'assets/property-floorplan.jpg';
const propHorizon = 'assets/prop-horizon.jpg';
const propParkview = 'assets/prop-parkview.jpg';
const propBanksia = 'assets/prop-banksia.jpg';
const propCoastal = 'assets/prop-coastal.jpg';
const propRiverside = 'assets/prop-riverside.jpg';
const propSunrise = 'assets/prop-sunrise.jpg';

const interiorGallery = [
  { src: living, alt: "Open plan accessible living area with wide circulation", caption: "Open plan living" },
  { src: kitchen, alt: "Universal design kitchen with lowered benchtops", caption: "Universal design kitchen" },
  { src: bedroom, alt: "Bedroom with ceiling hoist and adjustable bed", caption: "Bedroom with ceiling hoist" },
  { src: bathroomImg, alt: "Roll-in shower bathroom with grab rails", caption: "Roll-in shower bathroom" },
];

const galleryFor = (heroSrc, heroAlt) => [
  { src: heroSrc, alt: heroAlt, caption: "Street view & ramp access" },
  ...interiorGallery,
];

const properties = [
  {
    slug: "horizon-villa-melbourne-west",
    name: "Horizon Villa",
    suburb: "Point Cook",
    state: "VIC",
    postcode: "3030",
    category: "High Physical Support",
    buildType: "Villa",
    bedrooms: 3,
    bathrooms: 3,
    parking: 2,
    residents: 2,
    available: "Q1 2026",
    status: "Coming Soon",
    pricing: "Funded under NDIS SDA — High Physical Support, 1–2 resident dwelling, fire sprinklers.",
    sil: "SIL provider to be confirmed — open to participant choice and existing relationships.",
    shortDescription:
      "A purpose-built High Physical Support villa in Point Cook with full ceiling hoist coverage, generous circulation, and a private courtyard.",
    description: [
      "Horizon Villa is a brand-new Specialist Disability Accommodation home designed to the SDA High Physical Support standard. Every room — including the kitchen, bathroom and outdoor courtyard — has been planned around the daily movement needs of participants with very high physical support needs.",
      "Located in Point Cook in Melbourne's west, the home is within easy reach of Werribee Mercy Hospital, allied health clinics, Pacific Werribee shopping centre and the Werribee train line. The site sits on a quiet residential street with level footpaths and accessible public transport stops.",
      "The villa offers two private resident bedrooms with ensuites, plus a dedicated overnight assistance (OOA) room for support workers. The floor plan delivers continuous 1500mm circulation, a structural ceiling hoist track from bedroom through ensuite, and a courtyard sized for power chair turning.",
    ],
    highlights: [
      "Full ceiling hoist coverage bedroom to ensuite",
      "1500mm minimum circulation throughout",
      "Structural reinforcement to bathroom & bedroom walls",
      "Backup power for life-support equipment",
      "Fire sprinklers throughout (HPS requirement)",
      "Private OOA room with bathroom for support staff",
      "Level, step-free access from street to every room",
      "Smart home automation (lights, blinds, climate, door)",
    ],
    accessibility: [
      { title: "Entry & circulation", detail: "Level, step-free entry from the footpath. All doorways 950mm clear, hallways 1500mm wide, ample turning circles in every room." },
      { title: "Ceiling hoist", detail: "Continuous structural hoist track from each resident bedroom through to the ensuite. Compatible with all major hoist brands." },
      { title: "Bathroom", detail: "Roll-in shower with grab rails, wall-hung toilet with side transfer space, height-adjustable basin, anti-slip wet-area flooring." },
      { title: "Kitchen", detail: "Lowered induction cooktop with knee clearance, side-opening oven, pull-out pantry, lever taps, accessible appliance heights." },
      { title: "Bedroom", detail: "Space for hospital-grade adjustable bed plus mobile hoist, blackout blinds with smart control, nurse-call point." },
      { title: "Emergency & safety", detail: "Sprinklers, hard-wired smoke alarms, backup battery for medical equipment, accessible emergency egress from every room." },
    ],
    location: [
      { title: "Transport", detail: "750m to accessible bus stop, 3.5km to Williams Landing train station with lifts and tactile indicators." },
      { title: "Health", detail: "8 min drive to Werribee Mercy Hospital, GP and allied health within 2km." },
      { title: "Lifestyle", detail: "Pacific Werribee shopping centre, Cheetham Wetlands and Point Cook foreshore within 10 minutes." },
      { title: "Community", detail: "Quiet residential street, accessible footpaths, mixed neighbourhood of families and downsizers." },
    ],
    smartHome: [
      "Voice & app control for lights, blinds and climate",
      "Smart front door with video intercom",
      "Bed-side touchscreen for nurse call",
      "Wi-Fi 6 mesh coverage to every room",
      "Pre-wired for assistive technology upgrades",
    ],
    gallery: galleryFor(propHorizon, 'Horizon Villa exterior — accessible villa in Point Cook'),
    floorplan,
    nearby: [
      { name: "Werribee Mercy Hospital", distance: "8 min drive" },
      { name: "Williams Landing Station (accessible)", distance: "3.5 km" },
      { name: "Pacific Werribee Shopping Centre", distance: "10 min drive" },
      { name: "Point Cook Town Centre", distance: "5 min drive" },
      { name: "Allied health hub", distance: "1.8 km" },
      { name: "Accessible park & playground", distance: "650 m" },
    ],
  },
  {
    slug: "parkview-apartments-parramatta",
    name: "Parkview Apartments",
    suburb: "Parramatta",
    state: "NSW",
    postcode: "2150",
    category: "Fully Accessible",
    buildType: "Apartment",
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    residents: 1,
    available: "Q2 2026",
    status: "Under Construction",
    pricing: "Funded under NDIS SDA — Fully Accessible, 1 resident apartment.",
    sil: "Drop-in or 24/7 SIL options available — your choice of provider.",
    shortDescription:
      "Single-resident SDA apartment in central Parramatta with lift access, river views and walkable access to transport, hospitals and lifestyle.",
    description: [
      "Parkview Apartments offer brand-new SDA-compliant Fully Accessible homes in the heart of Parramatta. Each apartment is a one-resident dwelling designed for independent living with drop-in or 24/7 supports.",
      "The building is fully accessible from street to apartment door, with wide accessible lifts, level thresholds and emergency egress designed with the NCC Livable Housing Gold standard exceeded.",
      "Residents enjoy proximity to Westmead Health Precinct, Parramatta Light Rail, Westfield Parramatta and the riverside foreshore — one of Sydney's most accessible inner suburbs.",
    ],
    highlights: [
      "Single-resident Fully Accessible apartment",
      "Lift access, 1200mm corridors, 920mm doors",
      "Roll-in shower & accessible kitchen",
      "Smart home & video intercom",
      "Secure accessible parking with storage",
      "Communal accessible rooftop garden",
    ],
    accessibility: [
      { title: "Entry", detail: "Step-free from street to lift to apartment. Powered front door with video intercom." },
      { title: "Bathroom", detail: "Roll-in shower, drop-down rails, lever tapware, accessible WC with circulation space." },
      { title: "Kitchen", detail: "Lever taps, side-opening oven, induction cooktop with knee clearance, accessible storage." },
      { title: "Bedrooms", detail: "Space for queen bed with transfer access either side, smart blinds and lighting." },
      { title: "Emergency", detail: "Visual and audible alarms, accessible egress and refuge point on each floor." },
    ],
    location: [
      { title: "Transport", detail: "300m to accessible bus stop, 600m to Parramatta Station, 200m to Light Rail." },
      { title: "Health", detail: "Westmead Hospital 4km, multiple GPs and specialists within walking distance." },
      { title: "Lifestyle", detail: "Westfield Parramatta, Riverside Theatres and the foreshore walk all within 1km." },
    ],
    smartHome: [
      "App-controlled lights, blinds, AC and front door",
      "Voice assistant ready (Alexa / Google)",
      "Smoke & emergency alerts to nominated supports",
      "Fast NBN with mesh Wi-Fi",
    ],
    gallery: galleryFor(propParkview, 'Parkview Apartments exterior — accessible building in Parramatta'),
    floorplan,
    nearby: [
      { name: "Westmead Hospital", distance: "4 km" },
      { name: "Parramatta Station", distance: "600 m" },
      { name: "Parramatta Light Rail", distance: "200 m" },
      { name: "Westfield Parramatta", distance: "800 m" },
      { name: "Riverside foreshore walk", distance: "400 m" },
    ],
  },
  {
    slug: "banksia-house-brisbane-north",
    name: "Banksia House",
    suburb: "Chermside",
    state: "QLD",
    postcode: "4032",
    category: "Robust",
    buildType: "House",
    bedrooms: 4,
    bathrooms: 3,
    parking: 2,
    residents: 3,
    available: "Mid 2026",
    status: "Coming Soon",
    pricing: "Funded under NDIS SDA — Robust, 1–3 resident dwelling.",
    sil: "SIL provider matched to support behaviours of concern — open to participant choice.",
    shortDescription:
      "A three-resident Robust SDA home in Chermside built with impact-resistant materials, secure outdoor space and clear sightlines for safe support.",
    description: [
      "Banksia House is a purpose-built Robust SDA home for up to three participants whose support needs include behaviours that may cause injury to themselves or damage to the property.",
      "The home is built with impact-resistant linings, reinforced fixtures, laminated glazing, secure outdoor areas and clear sightlines between living spaces and the staff room — without feeling clinical.",
      "Chermside offers excellent accessible amenity: Westfield Chermside, The Prince Charles Hospital, accessible parks and frequent bus services along Gympie Road.",
    ],
    highlights: [
      "Robust-rated linings, doors, glazing and fixtures",
      "Secure, fully fenced outdoor space",
      "Dedicated support staff room with sightlines",
      "Sound-dampened bedrooms",
      "Resilient hot-water and HVAC systems",
      "Single-storey on a level block",
    ],
    accessibility: [
      { title: "Construction", detail: "Impact-resistant wall and door linings, laminated glazing, tamper-resistant fittings, anti-ligature hardware where appropriate." },
      { title: "Layout", detail: "Open sightlines from staff room to common areas, separation of resident bedrooms for sensory regulation." },
      { title: "Outdoor", detail: "Fully fenced garden with shade, sensory planting and circulation paths." },
      { title: "Safety", detail: "Monitored smoke and door sensors, robust nurse-call, accessible egress." },
    ],
    location: [
      { title: "Transport", detail: "Frequent accessible buses along Gympie Road, 700m to Chermside busway." },
      { title: "Health", detail: "The Prince Charles Hospital 2.5km, GP and allied health within 1km." },
      { title: "Lifestyle", detail: "Westfield Chermside 1km, accessible cinemas, library and aquatic centre nearby." },
    ],
    smartHome: [
      "Tamper-resistant smart switches",
      "Discreet door and movement sensors",
      "Climate control by zone",
      "Secure Wi-Fi with content controls",
    ],
    gallery: galleryFor(propBanksia, 'Banksia House exterior — Robust SDA home in Chermside'),
    floorplan,
    nearby: [
      { name: "The Prince Charles Hospital", distance: "2.5 km" },
      { name: "Westfield Chermside", distance: "1 km" },
      { name: "Chermside Busway", distance: "700 m" },
      { name: "Marchant Park (accessible)", distance: "1.2 km" },
    ],
  },
  {
    slug: "coastal-townhouse-adelaide",
    name: "Coastal Townhouse",
    suburb: "Glenelg North",
    state: "SA",
    postcode: "5045",
    category: "Improved Liveability",
    buildType: "Townhouse",
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    residents: 1,
    available: "Late 2026",
    status: "Coming Soon",
    pricing: "Funded under NDIS SDA — Improved Liveability, 1 resident dwelling.",
    sil: "Drop-in supports recommended — your choice of provider.",
    shortDescription:
      "Single-resident Improved Liveability townhouse a short stroll to Glenelg beach, with sensory-friendly finishes and excellent natural light.",
    description: [
      "Coastal Townhouse is an Improved Liveability SDA home designed for participants with sensory, intellectual or cognitive impairment. The design prioritises good lighting, contrast, wayfinding and a calm sensory environment.",
      "Located in Glenelg North, the home is walking distance to Jetty Road, the beach foreshore, the tram into Adelaide CBD and a network of accessible cafes and shops.",
    ],
    highlights: [
      "Improved sensory environment with natural light",
      "Wayfinding through colour contrast & signage",
      "Reduced glare finishes & acoustic treatment",
      "Lever taps, easy-grip hardware",
      "Single-storey, step-free entry",
      "Quiet, walkable beachside location",
    ],
    accessibility: [
      { title: "Sensory design", detail: "Matt finishes, controlled acoustics, soft natural light with adjustable blackout blinds." },
      { title: "Wayfinding", detail: "High-contrast door frames, intuitive room layout, clear signage where helpful." },
      { title: "Bathroom", detail: "Walk-in shower with seat, grab rails, lever tapware, accessible WC." },
      { title: "Kitchen", detail: "Easy-grip handles, induction cooktop with safety cut-off, accessible storage." },
    ],
    location: [
      { title: "Transport", detail: "Glenelg tram 400m, accessible bus services along Anzac Highway." },
      { title: "Health", detail: "Flinders Medical Centre 8km, GP and allied health within 1km." },
      { title: "Lifestyle", detail: "Glenelg beach 500m, Jetty Road cafes and shops 600m." },
    ],
    smartHome: [
      "Voice-activated lighting and climate",
      "Smart smoke alarms linked to supports",
      "Video doorbell with phone alerts",
    ],
    gallery: galleryFor(propCoastal, 'Coastal Townhouse exterior near Glenelg beach'),
    floorplan,
    nearby: [
      { name: "Glenelg Beach", distance: "500 m" },
      { name: "Glenelg Tram (accessible)", distance: "400 m" },
      { name: "Jetty Road shops & cafes", distance: "600 m" },
      { name: "Flinders Medical Centre", distance: "8 km" },
    ],
  },
  {
    slug: "riverside-residence-perth",
    name: "Riverside Residence",
    suburb: "Rivervale",
    state: "WA",
    postcode: "6103",
    category: "Fully Accessible",
    buildType: "Apartment",
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    residents: 1,
    available: "Available Now",
    status: "Available Now",
    pricing: "Funded under NDIS SDA — Fully Accessible, 1 resident apartment.",
    sil: "Drop-in supports — your choice of provider. SIL coordination available on request.",
    shortDescription:
      "A move-in-ready Fully Accessible apartment in Rivervale with lift access, parkland outlook and minutes to Perth CBD.",
    description: [
      "Riverside Residence is a brand-new Fully Accessible SDA apartment ready for tenancy now. Designed for a single resident with drop-in or scheduled supports, the home offers independence in a vibrant, well-serviced suburb.",
      "Rivervale is one of Perth's fastest-growing inner suburbs, with the Swan River foreshore, accessible parkland and Belmont Forum shopping centre all close by. Perth CBD is a 10-minute drive or accessible bus ride away.",
    ],
    highlights: [
      "Move-in ready — keys available now",
      "Single-resident Fully Accessible apartment",
      "Lift access, level thresholds, 920mm doors",
      "Roll-in shower & accessible kitchen",
      "Smart home & secure entry",
      "Allocated accessible parking",
    ],
    accessibility: [
      { title: "Entry", detail: "Step-free street to door, powered entry, video intercom." },
      { title: "Bathroom", detail: "Roll-in shower, grab rails, accessible WC with side transfer." },
      { title: "Kitchen", detail: "Knee clearance under cooktop and sink, lever taps, side-opening oven." },
      { title: "Bedrooms", detail: "Master with ensuite and transfer space, second bedroom for visitor or support worker." },
    ],
    location: [
      { title: "Transport", detail: "Accessible bus stop 150m, Burswood Station 2km." },
      { title: "Health", detail: "St John of God Mt Lawley 6km, multiple GP & allied health within 2km." },
      { title: "Lifestyle", detail: "Swan River foreshore 800m, Crown Perth 2km, Belmont Forum 3km." },
    ],
    smartHome: [
      "App control of lights, blinds, climate, door",
      "Voice assistant integration",
      "NBN fibre with mesh Wi-Fi",
    ],
    gallery: galleryFor(propRiverside, 'Riverside Residence exterior in Rivervale Perth'),
    floorplan,
    nearby: [
      { name: "Swan River foreshore", distance: "800 m" },
      { name: "Burswood Station", distance: "2 km" },
      { name: "Belmont Forum", distance: "3 km" },
      { name: "Perth CBD", distance: "10 min" },
    ],
  },
  {
    slug: "sunrise-villas-gold-coast",
    name: "Sunrise Villas",
    suburb: "Robina",
    state: "QLD",
    postcode: "4226",
    category: "High Physical Support",
    buildType: "Villa",
    bedrooms: 3,
    bathrooms: 3,
    parking: 2,
    residents: 2,
    available: "Q3 2026",
    status: "Coming Soon",
    pricing: "Funded under NDIS SDA — High Physical Support, 1–2 resident dwellings.",
    sil: "SIL provider to be confirmed — your choice.",
    shortDescription:
      "High Physical Support villas in Robina with full hoist coverage, generous courtyards, and walkable access to Robina Town Centre and hospital.",
    description: [
      "Sunrise Villas is a small cluster of brand-new High Physical Support SDA homes in the Gold Coast's Robina growth corridor. Each villa is a two-resident dwelling with private bedrooms, ensuites and an OOA room for overnight support.",
      "The site is a level block on a quiet street, within a short drive of Robina Hospital, Robina Town Centre and the heavy-rail Robina station with full accessibility.",
    ],
    highlights: [
      "Full ceiling hoist coverage",
      "Reinforced bathroom & bedroom structure",
      "Backup power & fire sprinklers",
      "Private OOA room with bathroom",
      "Smart home automation throughout",
      "Generous accessible courtyard",
    ],
    accessibility: [
      { title: "Hoist", detail: "Structural hoist track from each bedroom through to ensuite." },
      { title: "Bathroom", detail: "Roll-in shower, height-adjustable basin, accessible WC with side transfer." },
      { title: "Kitchen", detail: "Lowered induction cooktop, side-opening oven, lever taps." },
      { title: "Emergency", detail: "Sprinklers, smoke alarms, backup battery for medical equipment." },
    ],
    location: [
      { title: "Transport", detail: "Robina Station (accessible) 2.5km, accessible buses along Robina Town Centre Dr." },
      { title: "Health", detail: "Robina Hospital 1.5km, allied health precinct adjacent." },
      { title: "Lifestyle", detail: "Robina Town Centre 1.8km, accessible parks and pathways throughout." },
    ],
    smartHome: [
      "Voice & app control for environmental systems",
      "Bedside touchscreen with nurse-call",
      "Smart climate and blinds by zone",
      "Pre-wired for assistive tech upgrades",
    ],
    gallery: galleryFor(propSunrise, 'Sunrise Villas exterior in Robina Gold Coast'),
    floorplan,
    nearby: [
      { name: "Robina Hospital", distance: "1.5 km" },
      { name: "Robina Town Centre", distance: "1.8 km" },
      { name: "Robina Station (accessible)", distance: "2.5 km" },
      { name: "Accessible park", distance: "500 m" },
    ],
  },
];

function getProperty(slug) {
  return properties.find((p) => p.slug === slug);
}

if (typeof window !== 'undefined') {
  window.properties = properties;
  window.getProperty = getProperty;
}
