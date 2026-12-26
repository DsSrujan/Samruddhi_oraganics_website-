/**
 * Central business configuration — update contact details and optional packaging PNGs here.
 */
export const SITE_CONFIG = {
  brandName: 'Samruddhi Organics',
  shortName: 'SAMRUDDHI',
  packagingBrand: 'SAMRUDDHI ORGANIC',
  tagline: 'Integrated Agricultural Solutions',
  region: 'Dakshina Kannada / Mangaluru Belt, Karnataka, India',
  regionShort: 'Karnataka, India',

  // Live business credentials (primary WhatsApp & business line: Sathwik Krishna)
  email: 'sathwikkrishna9611@gmail.com',
  phoneDisplay: '+91 96635 41622',
  whatsappNumber: '919663541622', // Digits only, country code + number (no '+')

  socials: {
    instagram: 'https://www.instagram.com/samruddhiorganics2025?fqnt=YW82bm1lMHQwdWFo',
    linkedin: 'https://www.linkedin.com/company/samruddhiorganic/posts/',
  },

  // Optional: Drop high-res studio label PNGs into public/packaging/ and set paths here
  // Leave null to use the built-in high-DPI procedural canvas packaging textures.
  packagingTextures: {
    frontUrl: null, // e.g. '/packaging/garden-care-front.png'
    backUrl: null,  // e.g. '/packaging/garden-care-back.png'
  },
};

export const SERVICE_PILLARS = [
  {
    id: 1,
    num: '01',
    badge: '01 · Organic Inputs',
    title: 'Organic Fertilizers & Agricultural Inputs',
    description:
      'Great harvests start with living soil. We supply reliable organic fertilizers and essential agricultural inputs to farmers and nurseries—restoring microbial balance and keeping root systems resilient season after season.',
    tags: ['Nursery & Bulk Supply', 'Verified Organic'],
    ctaLabel: 'Book This Service',
    serviceOption: 'Organic Fertilizers & Agricultural Inputs',
    hintTouch: 'Tap anywhere to bloom living roots',
    hintDesktop: 'Move to bend orbits · Click to bloom roots',
  },
  {
    id: 2,
    num: '02',
    badge: '02 · Consultancy',
    title: 'Agricultural Consultancy',
    description:
      'Guesswork is expensive. When crops show yellowing leaves or stunted growth, our expert consultancy steps in with practical, science-backed guidance on crop management, deficiency diagnosis, and fertilizer scheduling.',
    tags: ['Deficiency Diagnosis', 'Crop-Stage Advisory'],
    ctaLabel: 'Request Details',
    serviceOption: 'Agricultural Consultancy',
    hintTouch: 'Tap leaf to scan & trigger healing wave',
    hintDesktop: 'Move to scan leaf X-Ray · Click to trigger healing wave',
  },
  {
    id: 3,
    num: '03',
    badge: '03 · Custom Blends',
    title: 'Customized Fertilizer Preparation',
    description:
      'No two fields share the same history or crop demand. We formulate crop-specific and farm-specific fertilizer mixtures blended precisely to your agricultural requirements—so every gram feeds the plant instead of going to waste.',
    tags: ['Farm-Specific Ratios', 'Zero Wasted Inputs'],
    ctaLabel: 'Book This Service',
    serviceOption: 'Customized Fertilizer Preparation',
    hintTouch: 'Switch crop preset · Tap drum for turbo mix',
    hintDesktop: 'Switch crop preset · Click drum for turbo mix',
  },
  {
    id: 4,
    num: '04',
    badge: '04 · Soil Testing',
    title: 'Soil Testing & Nutrient Management',
    description:
      'Before opening a single bag, we listen to your soil. Through thorough soil analysis and deficiency mapping, we deliver scientifically guided dosage recommendations that protect soil health while boosting ROI.',
    tags: ['pH & NPK Analysis', 'Scientific Dosage Plans'],
    ctaLabel: 'Book This Service',
    serviceOption: 'Soil Testing & Nutrient Management',
    hintTouch: 'Tap soil bed to plunge fresh core sample',
    hintDesktop: 'Click soil bed to plunge fresh core auger',
  },
  {
    id: 5,
    num: '05',
    badge: '05 · Field Services',
    title: 'Agricultural Field Services',
    description:
      'Advice only works when it reaches the soil on time. We handle farm maintenance, precision fertilizer application, and essential field operations—giving growers dependable execution without daily stress.',
    tags: ['Timely Maintenance', 'Precision Application'],
    ctaLabel: 'Request Details',
    serviceOption: 'Agricultural Field Services',
    hintTouch: 'Tap any palm row to dispatch applicator',
    hintDesktop: 'Click any palm row to dispatch applicator',
  },
  {
    id: 6,
    num: '06',
    badge: '06 · Workforce & Mech.',
    title: 'Managed Workforce & Mechanization',
    expandingSoon: true,
    description:
      'Our upcoming expansion brings trained agricultural teams, dedicated field supervisors, and modern machinery together—delivering professionally managed farm services across taluk farm plots on schedule.',
    tags: ['Trained Teams & Supervisors', 'Modern Machinery'],
    ctaLabel: 'Request Details',
    serviceOption: 'Managed Workforce & Mechanization',
    hintTouch: 'Tap any taluk node to dispatch convoy',
    hintDesktop: 'Hover/Click any taluk node to dispatch convoy',
  },
];

export const GARDEN_CARE_LAYERS = [
  {
    id: 1,
    num: '01',
    name: 'Panchagavya',
    share: '30%',
    role: 'Bio-Growth Activator',
    description:
      'Traditional fermented bio-enhancer rich in beneficial microbes, natural growth hormones, and enzymes that accelerate flowering and canopy vigor.',
    color: '#D99B38',
    accentBg: 'rgba(217, 155, 56, 0.14)',
    topFill: '#E5B257',
    leftFill: '#BA7E24',
    rightFill: '#9A6619',
    particles: '#FCE5B0',
    metric: 'Microbial Boost',
  },
  {
    id: 2,
    num: '02',
    name: 'Neem Cake',
    share: '25%',
    role: 'Natural Root Shield',
    description:
      'Cold-pressed neem residue that slowly releases organic nitrogen while safeguarding tender roots from soil-borne pests and nematodes.',
    color: '#4D7C46',
    accentBg: 'rgba(77, 124, 70, 0.14)',
    topFill: '#64985B',
    leftFill: '#3D6537',
    rightFill: '#2C4B28',
    particles: '#C7E3BE',
    metric: 'Pest Resilience',
  },
  {
    id: 3,
    num: '03',
    name: 'Seaweed Extract',
    share: '20%',
    role: 'Trace Mineral Tonic',
    description:
      'Marine bio-stimulant packed with chelated trace minerals, cytokinins, and alginic acid to improve nutrient uptake and drought tolerance.',
    color: '#17645F',
    accentBg: 'rgba(23, 100, 95, 0.14)',
    topFill: '#27847E',
    leftFill: '#145853',
    rightFill: '#0D3E3A',
    particles: '#A9DED9',
    metric: '60+ Trace Minerals',
  },
  {
    id: 4,
    num: '04',
    name: 'Vermicompost',
    share: '25%',
    role: 'Living Humus Base',
    description:
      'Nutrient-dense earthworm castings that build airy soil structure, lock in moisture around roots, and anchor every granule in living humus.',
    color: '#5C3A21',
    accentBg: 'rgba(92, 58, 33, 0.14)',
    topFill: '#784E2E',
    leftFill: '#4C2E18',
    rightFill: '#362011',
    particles: '#C8A88D',
    metric: 'Water Retention',
  },
];

export const PACK_VARIANTS = [
  {
    id: '500g',
    weight: '500g',
    label: 'Indoor Pots',
    bestFor: 'Indoor & balcony pots (6–10 planters)',
    serviceOption: 'Samruddhi Garden Care — 500g Pack',
    badge: null,
  },
  {
    id: '1kg',
    weight: '1kg',
    label: 'Home Gardens',
    bestFor: 'Home gardens & terrace vegetable beds',
    serviceOption: 'Samruddhi Garden Care — 1kg Pack',
    badge: 'Most Popular',
  },
  {
    id: '5kg',
    weight: '5kg',
    label: 'Nurseries & Farms',
    bestFor: 'Nurseries, orchards & serious growers',
    serviceOption: 'Samruddhi Garden Care — 5kg Pack',
    badge: 'Bulk Pack',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    num: '01',
    title: 'Soil Test',
    subtitle: 'Listen before you feed',
    description:
      'We collect a representative root-zone core sample from your plot or garden and evaluate pH, organic carbon, N-P-K levels, and visible deficiencies.',
    detail: 'Sample collection + lab analysis',
    icon: 'probe',
  },
  {
    num: '02',
    title: 'Custom Blend',
    subtitle: 'Precision organic formulation',
    description:
      'Using your lab profile and crop calendar, we craft a balanced organic mixture—blending neem, panchagavya, seaweed, and enriched vermicompost to ratio.',
    detail: 'Crop & farm-specific NPK balance',
    icon: 'blend',
  },
  {
    num: '03',
    title: 'Field Delivery & Application',
    subtitle: 'On time, right to the root zone',
    description:
      'Inputs arrive freshly batched and ready for placement. For plantations and larger plots, our field service team executes scheduled application accurately.',
    detail: 'Direct dispatch & root-zone dosing',
    icon: 'dispatch',
  },
  {
    num: '04',
    title: 'Ongoing Crop Consultancy',
    subtitle: 'Season-long support',
    description:
      'We stay with your crop through flowering, fruiting, and monsoon shifts—adjusting dosage guidance whenever foliage or soil moisture signals a change.',
    detail: 'WhatsApp & field follow-ups',
    icon: 'consult',
  },
];

export const ABOUT_METRICS = [
  { id: 'customers', target: 100, prefix: '', suffix: '+', label: 'Trusted Customers', sub: 'Farmers, nurseries & home gardeners' },
  { id: 'revenue', target: 20, prefix: '₹', suffix: 'L+', label: 'Cumulative Revenue', sub: 'Bootstrapped student-led growth' },
  { id: 'experience', target: 18, prefix: '', suffix: ' mo', label: 'Experience', sub: 'Field-tested across coastal Karnataka' },
];

export const TEAM_MEMBERS = [
  {
    id: 'sathwik',
    num: '01',
    name: 'Sathwik Krishna',
    role: 'Founder — Business Development',
    shortRole: 'Partnerships & Growth',
    photo: '/team/sathwik-suit-hd.jpg',
    phone: '+91 96635 41622',
    whatsapp: '919663541622',
    email: 'sathwikkrishna9611@gmail.com',
    isPrimary: true,
    bio: 'Leads partnerships, farmer outreach, and strategic growth.',
    focus: ['Partnerships', 'Farmer Outreach', 'Strategic Growth'],
    accent: '#FF6845',
    ring: '#D99B38',
    bookingOption: 'General Inquiry',
    quote: 'Every strong harvest begins with trust built face-to-face in the field.',
  },
  {
    id: 'suhan',
    num: '02',
    name: 'Suhan',
    role: 'Technical Lead',
    shortRole: 'Soil Science & Algorithms',
    photo: '/team/suhan.jpg',
    phone: '+91 82776 22905',
    whatsapp: '918277622905',
    email: 'suhan99802804@gmail.com',
    isPrimary: false,
    bio: 'Develops nutrient algorithms, QA for soil analyses, and pilot studies.',
    focus: ['Nutrient Algorithms', 'Soil Analysis QA', 'Pilot Studies'],
    accent: '#17645F',
    ring: '#207D77',
    bookingOption: 'Soil Testing & Nutrient Management',
    quote: 'Good soil data turns guesswork into predictable, healthier yields.',
  },
  {
    id: 'dhanush',
    num: '03',
    name: 'Dhanush',
    role: 'Marketing Lead',
    shortRole: 'Outreach & Community',
    photo: '/team/dhanush.jpg',
    phone: '+91 87624 64950',
    whatsapp: '918762464950',
    email: 'dhanushkulal963@gmail.com',
    isPrimary: false,
    bio: 'Manages farmer communications, events, and program enrollment.',
    focus: ['Farmer Communications', 'Field Events', 'Program Enrollment'],
    accent: '#3F764A',
    ring: '#59A36B',
    bookingOption: 'Agricultural Consultancy',
    quote: 'Making modern organic practices clear, welcoming, and accessible to every grower.',
  },
];

export const BOOKING_OPTIONS = [
  'Samruddhi Garden Care — 500g Pack',
  'Samruddhi Garden Care — 1kg Pack',
  'Samruddhi Garden Care — 5kg Pack',
  'Organic Fertilizers & Agricultural Inputs',
  'Agricultural Consultancy',
  'Customized Fertilizer Preparation',
  'Soil Testing & Nutrient Management',
  'Agricultural Field Services',
  'Managed Workforce & Mechanization',
  'General Inquiry',
];
