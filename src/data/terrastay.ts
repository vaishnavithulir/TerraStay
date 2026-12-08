export type Region = 'Wayanad' | 'Coorg' | 'Kodaikanal';

export interface Cabin {
  id: string;
  name: string;
  region: Region;
  elevation: string;
  materials: string;
  nightlyRate: number;
  maxGuests: number;
  summary: string;
  architecturalNote: string;
  mistWindow: string;
  starlinkSpeed: string;
  image: string;
  landscapeImage: string;
  amenities: string[];
  /** Day-of-month integers in Dec/Jan simulating high-demand peak dates for realistic availability feedback */
  peakDays: number[];
}

export interface AddOnOption {
  id: 'bonfire-dinner' | 'guided-trek' | 'farm-breakfast';
  name: string;
  description: string;
  price: number;
  billing: 'per-guest' | 'per-guest-night';
}

export interface ExperienceChapter {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  detail: string;
  image: string;
  imageAlt: string;
}

export interface GuestStory {
  id: string;
  quote: string;
  guestName: string;
  roleAndCity: string;
  cabinName: string;
  stayLength: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const TAX_RATE = 0.12;
export const MIN_NIGHTS = 1;
export const MAX_NIGHTS = 14;

export const REGION_HIGHLIGHTS: {
  region: Region;
  elevation: string;
  microclimate: string;
}[] = [
  {
    region: 'Wayanad',
    elevation: '1,180m – 1,340m',
    microclimate: 'Bamboo groves & morning cloud drift',
  },
  {
    region: 'Coorg',
    elevation: '1,050m',
    microclimate: 'Shade-grown Arabica & pepper vines',
  },
  {
    region: 'Kodaikanal',
    elevation: '2,130m',
    microclimate: 'High-altitude shola ridges & eucalyptus mist',
  },
];

export const CABINS: Cabin[] = [
  {
    id: 'shola-ridge',
    name: 'Shola Ridge House',
    region: 'Kodaikanal',
    elevation: '2,130 m',
    materials: 'Charred Cedar & Local Granite',
    nightlyRate: 11500,
    maxGuests: 4,
    summary:
      'Cantilevered over a quiet eucalyptus valley, with a granite hearth and wide eastern glass that catches dawn mist before it lifts.',
    architecturalNote:
      'Double-glazed teak casements hold warmth through 9°C mountain nights while passive solar slate floors heat naturally by noon.',
    mistWindow: 'Valley fog rolls across the deck from 05:45 to 08:30 AM.',
    starlinkSpeed: '180 Mbps down · 24 Mbps up',
    image: '/images/cabin-woods.jpg',
    landscapeImage: '/images/kodaikanal-mist.jpg',
    amenities: ['4 Guests', 'Wi-Fi', 'Private Deck', 'Granite Hearth', '2 Bedrooms'],
    peakDays: [24, 25, 26, 31],
  },
  {
    id: 'cardamom-hollow',
    name: 'Cardamom Hollow Pavilion',
    region: 'Wayanad',
    elevation: '1,180 m',
    materials: 'Rammed Earth & Reclaimed Teak',
    nightlyRate: 9200,
    maxGuests: 2,
    summary:
      'An intimate two-person sanctuary tucked inside a shaded spice clearing, designed around a covered veranda desk for deep focus.',
    architecturalNote:
      'Hand-tamped laterite earth walls regulate indoor humidity naturally during monsoon and winter mornings alike.',
    mistWindow: 'Cool canopy mist settles along the bamboo creek at dusk.',
    starlinkSpeed: '165 Mbps down · 22 Mbps up',
    image: '/images/cabin-garden.jpg',
    landscapeImage: '/images/wayanad-forest.jpg',
    amenities: ['2 Guests', 'Wi-Fi', 'Private Deck', 'Veranda Study', 'Rain Shower'],
    peakDays: [19, 20, 25, 26],
  },
  {
    id: 'estate-canopy',
    name: 'Estate Canopy Loft',
    region: 'Coorg',
    elevation: '1,050 m',
    materials: 'Warm Timber & Lime Plaster',
    nightlyRate: 10400,
    maxGuests: 3,
    summary:
      'Set above a working organic coffee and pepper slope, pairing warm pine joinery with quiet morning walks to the drying yard.',
    architecturalNote:
      'Elevated timber piers leave the forest floor undisturbed for wild fern undergrowth and seasonal estate streams.',
    mistWindow: 'Silver oak canopy clears around 09:00 AM after coffee blossom mist.',
    starlinkSpeed: '155 Mbps down · 20 Mbps up',
    image: '/images/cabin-interior.jpg',
    landscapeImage: '/images/coorg-estate.jpg',
    amenities: ['3 Guests', 'Wi-Fi', 'Private Deck', 'Estate Trail', 'Pour-Over Bar'],
    peakDays: [13, 14, 25, 26],
  },
  {
    id: 'streamline-barn',
    name: 'Streamline Timber Barn',
    region: 'Wayanad',
    elevation: '1,340 m',
    materials: 'Weathered Pine & Corrugated Slate',
    nightlyRate: 12800,
    maxGuests: 4,
    summary:
      'A creekside architectural cabin anchored beside a perennial mountain stream, built with twin studio desks and an outdoor stone firepit.',
    architecturalNote:
      'Reclaimed estate planks and acoustic wool insulation keep video calls crisp even during heavy highland rain.',
    mistWindow: 'Stream-level fog lingers under old-growth oaks until mid-morning.',
    starlinkSpeed: '175 Mbps down · 25 Mbps up',
    image: '/images/cabin-timber.jpg',
    landscapeImage: '/images/hero-mist.jpg',
    amenities: ['4 Guests', 'Wi-Fi', 'Private Deck', 'Creekside Firepit', 'Dual Workstations'],
    peakDays: [25, 26, 27, 30, 31],
  },
];

export const ADD_ONS: AddOnOption[] = [
  {
    id: 'bonfire-dinner',
    name: 'Bonfire Dinner',
    description: 'Wood-fired seasonal Malabar & Kodava supper served beside your private hearth (once per stay).',
    price: 950,
    billing: 'per-guest',
  },
  {
    id: 'guided-trek',
    name: 'Guided Trek',
    description: 'Three-hour dawn walk along shola ridgelines and spice streams with a local naturalist (once per stay).',
    price: 750,
    billing: 'per-guest',
  },
  {
    id: 'farm-breakfast',
    name: 'Farm-to-Table Breakfast',
    description: 'Daily basket of wood-baked sourdough, wild forest honey, orchard fruit, and estate filter coffee.',
    price: 550,
    billing: 'per-guest-night',
  },
];

export const EXPERIENCES: ExperienceChapter[] = [
  {
    number: '01',
    eyebrow: 'Estate Kitchen',
    title: 'Farm-to-table meals shaped by the harvest.',
    description:
      'Every morning starts with single-origin Coorg Arabica dripped fresh on your deck. Evening suppers draw from kitchen gardens within three kilometers—red matta rice, roasted jackfruit, wild greens, and warm stews cooked over tamarind wood.',
    detail: 'Zero plastic packaging · Dietary preferences noted before arrival',
    image: '/images/slow-coffee.jpg',
    imageAlt: 'Warm glass of morning estate coffee on a weathered wooden cabin table',
  },
  {
    number: '02',
    eyebrow: 'Remote Work Sanctuary',
    title: 'High-speed Starlink Wi-Fi without the city noise.',
    description:
      'Each cabin pairs dual-band Starlink satellite connectivity with solid teak desks, Herman Miller task seating, and 48-hour solar-plus-lithium battery reserves so a cloudburst never interrupts a product review.',
    detail: '155–180 Mbps tested throughput · Silent off-grid solar backup',
    image: '/images/experience-coffee.jpg',
    imageAlt: 'Quiet walnut-paneled cabin reading and study corner with books and armchair',
  },
  {
    number: '03',
    eyebrow: 'Unguided & Guided Trails',
    title: 'Step straight from your deck onto forest trails.',
    description:
      'No gated resort walls or paved promenades. Follow hand-drawn trail cards through shaded cardamom paths at your own pace, or join our resident tracker at first light to spot Malabar giant squirrels and hornbills.',
    detail: 'Private 14-acre to 40-acre buffers · Dawn ridge walks available',
    image: '/images/wayanad-forest.jpg',
    imageAlt: 'Misty green hills and moist deciduous forest canopy in Wayanad',
  },
];

export const GUEST_STORIES: GuestStory[] = [
  {
    id: 'story-ananya',
    quote:
      'I booked five workdays at Cardamom Hollow expecting spotty hill internet. Instead I ran three hours of Figma critiques each morning while mist drifted past the veranda, then closed my laptop at four to walk the spice creek.',
    guestName: 'Ananya Krishnan',
    roleAndCity: 'Staff Product Designer · Bengaluru',
    cabinName: 'Cardamom Hollow Pavilion',
    stayLength: '6 nights in November',
  },
  {
    id: 'story-rohan-meera',
    quote:
      'You can tell architects rather than hotel chains built Shola Ridge. The charred cedar smells subtly of rain, the granite hearth holds heat past midnight, and the breakfast basket arrives quietly on the deck without a knock.',
    guestName: 'Rohan & Meera Nair',
    roleAndCity: 'Architectural Conservationists · Kochi',
    cabinName: 'Shola Ridge House',
    stayLength: '3 nights in October',
  },
  {
    id: 'story-vikram',
    quote:
      'At Estate Canopy Loft, silence has real weight. No generator hum, zero highway noise—just silver oaks, strong black coffee at 6:30 AM, and reliable Starlink calls when the team needed me online.',
    guestName: 'Vikramaditya Rao',
    roleAndCity: 'Principal Engineer · Hyderabad',
    cabinName: 'Estate Canopy Loft',
    stayLength: '8 nights in September',
  },
];

export const HOUSE_RULES_FAQ: FaqItem[] = [
  {
    id: 'faq-checkin',
    question: 'What are the check-in, check-out, and last-mile access timings?',
    answer:
      'Check-in opens at 2:00 PM and check-out is at 11:00 AM. Because our cabins sit on steep forest tracks, our estate 4×4 jeep meets your vehicle at the base trailhead before 5:30 PM so you arrive comfortably before dusk.',
  },
  {
    id: 'faq-wifi',
    question: 'How reliable is Starlink Wi-Fi and power during rain or fog?',
    answer:
      'Each property runs an unobstructed roof-mounted Starlink dish backed by a dedicated 10 kWh LiFePO4 solar battery bank. Typical throughput stays between 155–180 Mbps with under 45 ms latency—tested daily for HD video calls.',
  },
  {
    id: 'faq-power',
    question: 'Are there any off-grid appliance guidelines?',
    answer:
      'To preserve our silent solar microgrid, cabins are equipped with induction kettles, wood-fired water heating, and low-draw warm lighting rather than hairdryers or heavy electric space heaters.',
  },
  {
    id: 'faq-quiet',
    question: 'What is the quiet-hours and wildlife etiquette?',
    answer:
      'Cabins sit within active Western Ghats biodiversity corridors. We keep exterior path lights amber and low after 9:30 PM, ask for zero amplified speakers outdoors, and keep bonfires strictly within stone hearth rings.',
  },
  {
    id: 'faq-cancel',
    question: 'Can I shift dates if weather or work schedules change?',
    answer:
      'Yes. Any stay inquiry or hold can be rescheduled once free of charge up to 7 days prior to check-in within the same season, or cancelled for a full refund up to 10 days before arrival.',
  },
];
