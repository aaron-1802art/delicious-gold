import type { OriginChapterItem, Product } from '../types/store';

export const SIGNATURE_PRODUCTS: Product[] = [
  {
    id: 'ajwa-500g',
    slug: 'ajwa-dates-500g',
    name: 'Ajwa Dates',
    weight: '500g',
    origin: 'Madinah',
    coordinates: '24.4672° N · 39.6112° E',
    tag: 'Bestseller',
    subtitle: 'Naturally sweet, soft-fleshed heritage harvest',
    price: 1050,
    image: '/images/ajwa-jar.jpg',
    description:
      'Cultivated in family-tended palm oases surrounding Al-Madinah and hand-graded for velvet dark skin, rounded sweetness, and tender pulp. Zero glucose glaze or added sugar.',
    highlights: [
      'Single-origin Al-Madinah Grade-A palm harvest',
      'Soft, melt-in-mouth pulp rich in potassium & fiber',
      'Sealed in UV-safe airtight pack within 48h of sorting',
    ],
    tasteNote: 'Gentle dark honey, plum & subtle cocoa warmth',
    textureNote: 'Supple, velvety-soft bite that melts effortlessly',
    profileNote: 'Balanced low-acid sweetness, never cloying',
    pairedWith: 'Morning black coffee, soaked Kashmiri almonds, or quiet mindful fasting',
    sweetnessScore: 7,
    chewScore: 4,
    nutritionPer100g: {
      energy: '282 kcal',
      fiber: '7.1 g',
      potassium: '696 mg',
    },
    defaultInStock: true,
  },
  {
    id: 'safawi-500g',
    slug: 'safawi-dates-500g',
    name: 'Safawi Dates',
    weight: '500g',
    origin: 'Al-Ula / Madinah',
    coordinates: '26.6086° N · 37.9232° E',
    tag: 'Rich & Chewy',
    subtitle: 'Glossy ebony fruit with deep caramelized finish',
    price: 1050,
    image: '/images/hero-dates.jpg',
    description:
      'Sun-ripened across mineral-rich Medina & Al-Ula soil, Safawi dates offer an intensely dark sheen and luscious caramelized chew built for sustained daily energy.',
    highlights: [
      'Deep, roasted fig & dark brown-sugar finish',
      'Naturally rich in iron, magnesium & trace minerals',
      'Clean, non-sticky skin ideal for travel & office jars',
    ],
    tasteNote: 'Rich caramelized brown sugar, roasted fig & molasses',
    textureNote: 'Semi-soft, dense & deeply satisfying chew',
    profileNote: 'Bold, expressive sweetness with lingering depth',
    pairedWith: 'Cardamom kahwa, walnut halves, or pre-workout fuel',
    sweetnessScore: 8.5,
    chewScore: 8,
    nutritionPer100g: {
      energy: '277 kcal',
      fiber: '6.8 g',
      potassium: '656 mg',
    },
    defaultInStock: true,
  },
  {
    id: 'ajwa-combo-1kg',
    slug: 'ajwa-dates-combo-1kg',
    name: 'Ajwa Dates Combo',
    weight: '1kg',
    origin: 'Twin Pack',
    coordinates: '2 × 500G · RESERVE BOX',
    tag: 'Save ₹100',
    subtitle: 'Dual 500g reserve jars curated for families & gifting',
    price: 2000,
    compareAtPrice: 2100,
    image: '/images/gift-hamper.jpg',
    description:
      'Two full 500g packs of our signature Medina Ajwa Dates presented in a cushioned Delicious Gold twin sleeve—saving ₹100 for festive tables and family households.',
    highlights: [
      'Two airtight 500g packs (1 kg total net weight)',
      'Instant ₹100 twin-pack savings off individual MRP',
      'Protected in cushioned Pan-India transit wrap',
    ],
    tasteNote: 'Identical Grade-A Medina honey-plum richness across both jars',
    textureNote: 'Moisture-locked tenderness sealed at harvest peak',
    profileNote: 'Generous dual-jar reserve for daily ritual & sharing',
    pairedWith: 'Festive hosting, family gifting, or monthly household pantry',
    sweetnessScore: 7,
    chewScore: 4,
    nutritionPer100g: {
      energy: '282 kcal',
      fiber: '7.1 g',
      potassium: '696 mg',
    },
    toggleableStock: true,
    defaultInStock: false,
  },
];

export const ORIGIN_SPREAD: OriginChapterItem[] = [
  {
    index: '01',
    meta: 'ORIGIN · 24.46° N · AL-MADINAH',
    title: 'Madinah',
    italicTitle: 'Orchards',
    caption:
      'Ripened beneath desert sun and watered by ancient volcanic aquifers, every palm cluster is picked at peak natural sugar maturity.',
    image: '/images/hero-dates.jpg',
    speed: 38,
  },
  {
    index: '02',
    meta: 'CRAFT · 48H COLD SELECTION',
    title: 'Hand-Sorted',
    italicTitle: 'Freshness',
    caption:
      'Zero glucose bath, zero oil polish. Only plump, unbroken fruits with natural matte-velvet sheen make the Delicious Gold cut.',
    image: '/images/ajwa-jar.jpg',
    speed: -34,
  },
  {
    index: '03',
    meta: 'TRANSIT · 18,000+ PIN CODES',
    title: 'Sealed for',
    italicTitle: 'India',
    caption:
      'Vacuum-protected and dispatched within 24 hours from cold-chain hubs so every bite tastes newly harvested.',
    image: '/images/gift-hamper.jpg',
    speed: 28,
  },
];

export const SUPPLY_CITIES = [
  'MUMBAI',
  'NEW DELHI',
  'BENGALURU',
  'HYDERABAD',
  'AHMEDABAD',
  'CHENNAI',
  'PUNE',
  'KOLKATA',
];

export const TESTIMONIALS = [
  {
    id: 'rev-1',
    name: 'Imran Qureshi',
    city: 'Mumbai',
    edition: 'Ajwa Dates · 500g',
    quote:
      'Soft, matte-velvet Medina Ajwa with zero artificial syrup shine. Easily the closest thing to buying straight from Al-Madinah.',
  },
  {
    id: 'rev-2',
    name: 'Meera Krishnan',
    city: 'Bengaluru',
    edition: 'Safawi Dates · 500g',
    quote:
      'Rich caramelized chew without feeling overly sugary. Switched our household evening dessert ritual to Safawi with black tea.',
  },
  {
    id: 'rev-3',
    name: 'Tariq Hospitality',
    city: 'New Delhi',
    edition: 'Corporate Order · 150 Packs',
    quote:
      'Consistent grading across every single pack in our Diwali corporate dispatch. Punctual logistics and immaculate presentation.',
  },
];
