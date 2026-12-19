import type { ComparisonRow, Product } from '../types/store';

export const SIGNATURE_PRODUCTS: Product[] = [
  {
    id: 'ajwa-500g',
    slug: 'ajwa-dates-500g',
    name: 'Ajwa Dates (500g)',
    weight: '500g',
    category: 'Dates',
    badge: 'Bestseller',
    subtitle: 'Naturally Sweet & Soft Arabian Khajoor',
    price: 1050,
    origin: 'Al-Madinah, Saudi Arabia',
    image: '/images/ajwa-jar.jpg',
    description:
      'Cultivated in the historic palm groves of Al-Madinah and hand-sorted for plumpness, velvety dark skin, and gentle caramel-plum sweetness. Sealed fresh with zero added sugar or glucose glaze.',
    highlights: [
      'Authentic Medina Grade-A harvest',
      'Soft, melt-in-mouth flesh with rich fiber',
      'Airtight golden-lidded freshness pack',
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
    category: 'Dates',
    badge: 'Rich & Chewy',
    subtitle: 'Fresh Arabian Khajur with Rich Taste',
    price: 1050,
    origin: 'Al-Madinah, Saudi Arabia',
    image: '/images/hero-dates.jpg',
    description:
      'Prized for its deep ebony sheen and satisfyingly chewy bite, Safawi Khajur delivers deep roasted-fig notes and sustained natural energy—ideal for daily mornings, gifting, and post-workout recovery.',
    highlights: [
      'Deep, complex brown-sugar & fig flavor',
      'Rich in natural iron, magnesium & potassium',
      'Moisture-locked within 48 hours of sorting',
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
    category: 'Combos',
    badge: 'Best Value',
    subtitle: 'Twin Pack · Save ₹100',
    price: 2000,
    compareAtPrice: 2100,
    origin: 'Al-Madinah, Saudi Arabia',
    image: '/images/gift-hamper.jpg',
    description:
      'Two 500g signature packs of Medina Royal Ajwa Dates curated for families, festive tables, and thoughtful gifting—delivering ₹100 savings with cushioned Pan-India transit protection.',
    highlights: [
      '2 × 500g sealed packs (1 kg total)',
      'Instant ₹100 savings over single packs',
      'Ready-to-gift Delicious Gold sleeve',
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

export const DATE_COMPARISON: ComparisonRow[] = [
  {
    attribute: 'Sweetness',
    ajwa: 'Mild, rounded honey-plum sweetness',
    safawi: 'Deeper, rich caramelized fig sweetness',
  },
  {
    attribute: 'Texture',
    ajwa: 'Soft, velvety & tender melt-in-mouth',
    safawi: 'Semi-soft with a lush, satisfying chew',
  },
  {
    attribute: 'Origin',
    ajwa: 'Heritage Groves, Al-Madinah',
    safawi: 'Medina Region, Saudi Arabia',
  },
  {
    attribute: 'Best For',
    ajwa: 'Daily wellness, gifting & gentle palate',
    safawi: 'Energy snacking, desserts & bold flavor',
  },
];

export const TESTIMONIALS = [
  {
    id: 'rev-1',
    name: 'Imran Qureshi',
    city: 'Mumbai',
    tag: 'Verified Buyer · Ajwa Dates (500g)',
    quote:
      'Genuinely soft Medina Ajwa—no dry skin or artificial syrup shine. The packaging feels worthy of a luxury boutique.',
  },
  {
    id: 'rev-2',
    name: 'Meera Krishnan',
    city: 'Bengaluru',
    tag: 'Verified Buyer · Safawi Dates (500g)',
    quote:
      'Safawi has such a rich, chewy caramel bite. Delivered in two days in hygienic sealed jars with zero bruising.',
  },
  {
    id: 'rev-3',
    name: 'Tariq & Co. Hospitality',
    city: 'New Delhi',
    tag: 'Corporate Order · 120 Packs',
    quote:
      'Ordered festive corporate packs through Delicious Gold. Consistent grading across every single box and prompt dispatch.',
  },
];
