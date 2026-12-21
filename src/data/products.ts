import type { ComparisonRow, Product } from '../types/store';

export const SIGNATURE_PRODUCTS: Product[] = [
  {
    id: 'ajwa-500g',
    slug: 'ajwa-dates-500g',
    name: 'Ajwa Dates (500g)',
    weight: '500g',
    categoryKey: 'ajwa',
    tag: 'Bestseller',
    tagTone: 'emerald',
    subtitle: 'Madinah Origin · Soft & Sweet',
    price: 1050,
    origin: 'Al-Madinah, Saudi Arabia',
    image: '/images/ajwa-jar.jpg',
    description:
      'Cultivated in heritage Al-Madinah palm groves and hand-graded for plumpness, soft matte-dark skin, and delicate caramel-plum sweetness. Zero added sugar or glucose glaze.',
    highlights: [
      '100% single-origin Al-Madinah Grade-A harvest',
      'Naturally soft, tender pulp rich in fiber & potassium',
      'Hygienically sealed in an airtight golden-lidded jar',
    ],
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
    name: 'Safawi Dates (500g)',
    weight: '500g',
    categoryKey: 'safawi',
    tag: 'Rich & Chewy',
    tagTone: 'gold',
    subtitle: 'Fresh Arabian Khajur',
    price: 1050,
    origin: 'Al-Madinah, Saudi Arabia',
    image: '/images/hero-dates.jpg',
    description:
      'Prized for its glossy ebony sheen and luscious chewy bite, Safawi Khajur delivers deep caramelized brown-sugar and roasted-fig notes for sustained daily energy.',
    highlights: [
      'Moisture-locked within 48 hours of harvest sorting',
      'Rich in natural iron, magnesium & trace minerals',
      'Clean, non-sticky skin for daily wellness & gifting',
    ],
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
    name: 'Ajwa Dates Combo (1kg)',
    weight: '1kg',
    categoryKey: 'combos',
    tag: 'Save ₹100',
    tagTone: 'terracotta',
    subtitle: 'Twin Pack Value',
    price: 2000,
    compareAtPrice: 2100,
    origin: 'Al-Madinah, Saudi Arabia',
    image: '/images/gift-hamper.jpg',
    description:
      'Two 500g signature packs of Medina Ajwa Dates packed together for households, festive hosting, and thoughtful gifting—delivering instant ₹100 savings.',
    highlights: [
      'Two 500g sealed packs (1 kg total net weight)',
      'Instant ₹100 twin-pack savings off individual MRP',
      'Cushioned Pan-India transit wrap included',
    ],
    nutritionPer100g: {
      energy: '282 kcal',
      fiber: '7.1 g',
      potassium: '696 mg',
    },
    toggleableStock: true,
    defaultInStock: false,
  },
];

export const FEATURED_CATEGORIES = [
  {
    id: 'ajwa' as const,
    title: 'Ajwa Collection',
    caption: 'Madinah Soft Harvest',
    image: '/images/ajwa-jar.jpg',
  },
  {
    id: 'safawi' as const,
    title: 'Safawi Dates',
    caption: 'Deep Caramelized Chew',
    image: '/images/hero-dates.jpg',
  },
  {
    id: 'combos' as const,
    title: '1kg Value Combos',
    caption: 'Twin Packs · Save ₹100',
    image: '/images/gift-hamper.jpg',
  },
];

export const DATE_COMPARISON: ComparisonRow[] = [
  {
    attribute: 'Sweetness',
    ajwa: 'Gentle, rounded honey-plum sweetness',
    safawi: 'Deeper, rich caramelized fig sweetness',
  },
  {
    attribute: 'Texture',
    ajwa: 'Soft, velvety & tender melt-in-mouth',
    safawi: 'Semi-soft with a lush, satisfying chew',
  },
  {
    attribute: 'Color',
    ajwa: 'Deep matte-ebony with fine natural creases',
    safawi: 'Dark mahogany-black with glossy skin',
  },
  {
    attribute: 'Best For',
    ajwa: 'Morning wellness, gifting & gentle palates',
    safawi: 'Active energy, chai pairing & bold flavor',
  },
];

export const SUPPLY_CITIES = [
  'Mumbai',
  'New Delhi',
  'Bengaluru',
  'Hyderabad',
  'Ahmedabad',
  'Chennai',
  'Pune',
  'Kolkata',
];

export const TESTIMONIALS = [
  {
    id: 'rev-1',
    name: 'Imran Qureshi',
    city: 'Mumbai',
    product: 'Ajwa Dates (500g)',
    quote:
      'Genuinely soft Medina Ajwa with zero artificial sugar glaze. The jar arrived sealed tight and tasted freshly harvested.',
  },
  {
    id: 'rev-2',
    name: 'Meera Krishnan',
    city: 'Bengaluru',
    product: 'Safawi Dates (500g)',
    quote:
      'Safawi has such a deep caramel chew. My family switched from processed sweets to two dates with evening tea.',
  },
  {
    id: 'rev-3',
    name: 'Tariq Hospitality',
    city: 'New Delhi',
    product: 'Corporate Order · 150 Packs',
    quote:
      'Ordered festive corporate packs through Delicious Gold. Every box had uniform grading and prompt Pan-India delivery.',
  },
];
