import type { Product } from '../types/store';

export const SIGNATURE_PRODUCTS: Product[] = [
  {
    id: 'ajwa-500g',
    slug: 'ajwa-dates-500g',
    name: 'Ajwa Dates (500g)',
    weight: '500g',
    pillText: 'Bestseller',
    pillTone: 'emerald',
    subtitle: 'Naturally Sweet & Soft',
    revealNote: 'Tender Medina Pulp · Zero Added Sugar',
    price: 1050,
    origin: 'Al-Madinah, Saudi Arabia',
    image: '/images/ajwa-jar.jpg',
    description:
      'Cultivated in the historic palm groves of Al-Madinah and hand-sorted for plumpness, deep velvet skin, and gentle caramel-plum sweetness. Sealed fresh with zero glucose glaze.',
    highlights: [
      'Grade-A Medina harvest, hand-graded for softness',
      'Naturally rich in dietary fiber & potassium',
      'Hygienically packed in airtight keepsake jar',
    ],
    tasteProfile: 'Rounded honey-plum & mild cocoa warmth',
    textureProfile: 'Soft, velvety & tender melt-in-mouth',
    bestFor: 'Morning wellness, mindful snacking & gifting',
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
    pillText: 'Rich & Chewy',
    pillTone: 'gold',
    subtitle: 'Fresh Arabian Khajur',
    revealNote: 'Deep Caramelized Chew · Rich Minerals',
    price: 1050,
    origin: 'Al-Madinah, Saudi Arabia',
    image: '/images/hero-dates.jpg',
    description:
      'Prized for its glossy ebony finish and satisfyingly chewy bite, Safawi Khajur brings deep caramelized brown-sugar and roasted-fig notes for sustained natural energy.',
    highlights: [
      'Moisture-locked within 48 hours of harvest sorting',
      'Rich in natural iron, magnesium & energy',
      'Clean non-sticky skin for effortless snacking',
    ],
    tasteProfile: 'Deep caramelized fig & brown-sugar richness',
    textureProfile: 'Lush semi-soft with a satisfying chew',
    bestFor: 'Pre-workout energy, desserts & bold palates',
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
    pillText: 'Save ₹100',
    pillTone: 'crimson',
    subtitle: 'Twin Pack Value',
    revealNote: '2 × 500g Sealed Packs · Family & Gifting',
    price: 2000,
    compareAtPrice: 2100,
    origin: 'Al-Madinah, Saudi Arabia',
    image: '/images/gift-hamper.jpg',
    description:
      'Two 500g packs of Medina Royal Ajwa Dates curated for households, festive tables, and generous gifting—delivering instant ₹100 twin-pack savings with cushioned transit wrap.',
    highlights: [
      'Two full 500g airtight packs (1 kg total)',
      'Save ₹100 compared to individual packs',
      'Ideal for families, Ramadan & festive gifting',
    ],
    tasteProfile: 'Signature Medina honey-plum consistency',
    textureProfile: 'Plump, soft & moisture-locked across both packs',
    bestFor: 'Family sharing, festive hosting & value buyers',
    nutritionPer100g: {
      energy: '282 kcal',
      fiber: '7.1 g',
      potassium: '696 mg',
    },
    toggleableStock: true,
    defaultInStock: false,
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
    tag: 'Ajwa Dates (500g) · Verified Buyer',
    quote:
      'Soft, plump Medina Ajwa with zero artificial sugar glaze. The jar arrived sealed tight and tasted remarkably fresh.',
  },
  {
    id: 'rev-2',
    name: 'Meera Krishnan',
    city: 'Bengaluru',
    tag: 'Safawi Dates (500g) · Verified Buyer',
    quote:
      'Safawi has such a deep, chewy caramel taste. My family switched from processed sweets to two dates with evening chai.',
  },
  {
    id: 'rev-3',
    name: 'Tariq Hospitality',
    city: 'New Delhi',
    tag: 'Corporate Gifting · 150 Packs',
    quote:
      'Ordered festive corporate packs through Delicious Gold. Every box had uniform grading and arrived ahead of schedule.',
  },
];
