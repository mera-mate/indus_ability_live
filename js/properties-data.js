const exterior = 'assets/property-exterior.jpg';
const tourVideo = 'assets/property-ellam-drive-tour.mp4';
const kitchen = 'assets/property-kitchen.jpg';
const bedroom = 'assets/property-bedroom.jpg';
const bathroomImg = 'assets/property-bathroom2.jpg';
const living = 'assets/property-living.jpg';
const floorplan = 'assets/property-floorplan.jpg';

const interiorGallery = [
  { src: living, alt: 'Open plan accessible living area with wide circulation', caption: 'Open plan living' },
  { src: kitchen, alt: 'Universal design kitchen with lowered benchtops', caption: 'Universal design kitchen' },
  { src: bedroom, alt: 'Bedroom with ceiling hoist and adjustable bed', caption: 'Bedroom with ceiling hoist' },
  { src: bathroomImg, alt: 'Roll-in shower bathroom with grab rails', caption: 'Roll-in shower bathroom' },
];

const galleryFor = (heroSrc, heroAlt) => [
  { type: 'video', src: tourVideo, poster: heroSrc, alt: 'Video tour of Ellam Drive Residence — SDA home at 136 Ellam Drive, Seven Hills NSW', caption: 'Property video tour' },
  { src: heroSrc, alt: heroAlt, caption: 'Street view & ramp access' },
  ...interiorGallery,
];

const properties = [
  {
    slug: 'ellam-drive-seven-hills',
    name: 'Ellam Drive Residence',
    address: '136 Ellam Drive',
    suburb: 'Seven Hills',
    state: 'NSW',
    postcode: '2147',
    category: 'High Physical Support',
    buildType: 'House',
    bedrooms: 3,
    bathrooms: 2,
    parking: 2,
    residents: 2,
    available: 'Now',
    status: 'Available Now',
    pricing: 'Funded under NDIS SDA — High Physical Support, 1–2 resident dwelling.',
    sil: 'SIL provider to be confirmed — open to participant choice and existing relationships.',
    shortDescription:
      'Purpose-built High Physical Support SDA home at 136 Ellam Drive, Seven Hills — step-free access, generous circulation and a connected Western Sydney location.',
    description: [
      'Ellam Drive Residence is Indus Ability\'s Specialist Disability Accommodation home at 136 Ellam Drive, Seven Hills NSW 2147. Designed to the NDIS SDA High Physical Support standard, the dwelling supports participants with very high physical support needs in a well-connected Western Sydney neighbourhood.',
      'Located in Seven Hills, the home is within reach of Blacktown Hospital, allied health services, shopping centres and the Seven Hills train station on the T1 Western Line. The property sits on a quiet residential street with level footpaths and accessible public transport nearby.',
      'The home offers private resident bedrooms with accessible bathrooms, generous 1500mm circulation throughout, structural readiness for ceiling hoists and a layout planned around safe daily movement, personal care and independence.',
    ],
    highlights: [
      '136 Ellam Drive, Seven Hills NSW 2147',
      'High Physical Support SDA design category',
      '1500mm minimum circulation throughout',
      'Step-free entry from street to every room',
      'Structural reinforcement for hoist and grab rails',
      'Accessible kitchen and roll-in bathroom',
      'Smart home automation (lights, blinds, climate)',
      'Quiet residential street in Western Sydney',
    ],
    accessibility: [
      { title: 'Entry & circulation', detail: 'Level, step-free entry from the footpath. All doorways 950mm clear, hallways 1500mm wide, ample turning circles in every room.' },
      { title: 'Ceiling hoist', detail: 'Structural hoist provision from bedrooms through to bathrooms. Compatible with all major hoist brands.' },
      { title: 'Bathroom', detail: 'Roll-in shower with grab rails, wall-hung toilet with side transfer space, height-adjustable basin, anti-slip wet-area flooring.' },
      { title: 'Kitchen', detail: 'Lowered induction cooktop with knee clearance, side-opening oven, pull-out pantry, lever taps, accessible appliance heights.' },
      { title: 'Bedroom', detail: 'Space for hospital-grade adjustable bed plus mobile hoist, blackout blinds with smart control, nurse-call point.' },
      { title: 'Emergency & safety', detail: 'Hard-wired smoke alarms, backup battery for medical equipment, accessible emergency egress from every room.' },
    ],
    location: [
      { title: 'Transport', detail: 'Accessible bus services nearby, Seven Hills Station (T1 Western Line) within a short drive with lifts and tactile indicators.' },
      { title: 'Health', detail: 'Blacktown Hospital and allied health clinics within easy reach. Westmead Health Precinct accessible by train or road.' },
      { title: 'Lifestyle', detail: 'Blacktown shopping precinct, parks and community facilities nearby. Established residential neighbourhood with local amenity.' },
      { title: 'Community', detail: 'Quiet residential street in Seven Hills, accessible footpaths and mixed neighbourhood of families and downsizers.' },
    ],
    smartHome: [
      'Voice & app control for lights, blinds and climate',
      'Smart front door with video intercom',
      'Bed-side touchscreen for nurse call',
      'Wi-Fi 6 mesh coverage to every room',
      'Pre-wired for assistive technology upgrades',
    ],
    gallery: galleryFor(exterior, 'Ellam Drive Residence exterior — SDA home at 136 Ellam Drive, Seven Hills NSW'),
    floorplan,
    nearby: [
      { name: 'Seven Hills Station (accessible)', distance: 'Short drive' },
      { name: 'Blacktown Hospital', distance: 'Nearby' },
      { name: 'Blacktown shopping precinct', distance: 'Nearby' },
      { name: 'Allied health services', distance: 'Local area' },
      { name: 'Accessible bus stop', distance: 'Walking distance' },
      { name: 'Local parks & community facilities', distance: 'Nearby' },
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
