import type { BulkTier, ComparisonRow, Product } from '../types/store';

export const PRODUCTS: Product[] = [
  // === 3 SIGNATURE DELICIOUS GOLD PRODUCTS ===
  {
    id: 'ajwa-500g',
    slug: 'ajwa-dates-500g',
    name: 'Ajwa Dates (500g)',
    weight: '500g',
    category: 'Arabian Dates',
    badge: 'Bestseller',
    subtitle: 'Naturally Sweet & Soft Arabian Khajoor',
    price: 1050,
    compareAtPrice: 1250,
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
    isSignature: true,
    defaultInStock: true,
  },
  {
    id: 'safawi-500g',
    slug: 'safawi-dates-500g',
    name: 'Safawi Dates (500g)',
    weight: '500g',
    category: 'Arabian Dates',
    badge: 'Rich & Chewy',
    subtitle: 'Fresh Arabian Khajur with Rich Taste',
    price: 1050,
    compareAtPrice: 1250,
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
    isSignature: true,
    defaultInStock: true,
  },
  {
    id: 'ajwa-combo-1kg',
    slug: 'ajwa-dates-combo-1kg',
    name: 'Ajwa Dates Combo (1kg)',
    weight: '1kg',
    category: 'Combos & Hampers',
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
    isSignature: true,
    toggleableStock: true,
    defaultInStock: false,
  },

  // === EXOTIC CRATE-INSPIRED EXTENDED DATES & DRY FRUITS CATALOG ===
  {
    id: 'medjool-500g',
    slug: 'royal-medjool-dates-500g',
    name: 'Jumbo Medjool Dates (500g)',
    weight: '500g',
    category: 'Arabian Dates',
    badge: 'King of Dates',
    subtitle: 'Extra-large, lush honey-toffee indulgence',
    price: 1150,
    compareAtPrice: 1399,
    origin: 'Jordan Valley',
    image: '/images/hero-dates.jpg',
    description:
      'Generously sized, succulent Medjool dates prized for their fudgy caramel texture. Ideal for daily gourmet snacking or stuffing with almonds and pistachios.',
    highlights: [
      '22g+ jumbo fruit grade selection',
      'Zero crystallization or artificial syrup',
      'Vacuum-sealed freshness box',
    ],
    nutritionPer100g: {
      energy: '277 kcal',
      fiber: '6.7 g',
      potassium: '696 mg',
    },
    defaultInStock: true,
  },
  {
    id: 'kimia-500g',
    slug: 'kimia-mazafati-dates-500g',
    name: 'Kimia Mazafati Dates (500g)',
    weight: '500g',
    category: 'Arabian Dates',
    badge: 'Fresh Soft',
    subtitle: 'Silky, moist dark dates — India’s daily favorite',
    price: 490,
    compareAtPrice: 620,
    origin: 'Bam, Iran',
    image: '/images/ajwa-jar.jpg',
    description:
      'Naturally moist, velvety soft Kimia (Mazafati) dates cold-stored straight from harvest. Packed with natural potassium and instant energy.',
    highlights: [
      'Cold-chain stored at 4°C for peak freshness',
      'Creamy chocolate-caramel pulp',
      'Great for smoothies, shakes & daily snacking',
    ],
    nutritionPer100g: {
      energy: '268 kcal',
      fiber: '6.5 g',
      potassium: '690 mg',
    },
    defaultInStock: true,
  },
  {
    id: 'kalmi-500g',
    slug: 'kalmi-mabroom-dates-500g',
    name: 'Kalmi / Mabroom Dates (500g)',
    weight: '500g',
    category: 'Arabian Dates',
    badge: 'Balanced Sweet',
    subtitle: 'Slender dark-amber dates with mild nutty chew',
    price: 890,
    compareAtPrice: 1099,
    origin: 'Al-Ula, Saudi Arabia',
    image: '/images/ajwa-jar.jpg',
    description:
      'Long, sleek Kalmi (Mabroom) dates prized for their lower perceived sweetness and firm, satisfying chew with toasted hazelnut undertones.',
    highlights: [
      'Firm non-sticky skin — easy to carry',
      'Mild sweetness balanced for all ages',
      'Rich in dietary fiber and B-vitamins',
    ],
    nutritionPer100g: {
      energy: '274 kcal',
      fiber: '7.4 g',
      potassium: '660 mg',
    },
    defaultInStock: true,
  },
  {
    id: 'afghani-anjeer-500g',
    slug: 'afghani-royal-anjeer-500g',
    name: 'Afghani Royal Anjeer (500g)',
    weight: '500g',
    category: 'Dry Fruits & Anjeer',
    badge: 'Sulfur-Free',
    subtitle: 'Sun-dried golden figs rich in natural calcium & fiber',
    price: 820,
    compareAtPrice: 999,
    origin: 'Kandahar, Afghanistan',
    image: '/images/gift-hamper.jpg',
    description:
      'Tender, naturally sun-cured Afghani Anjeer rings selected for thin skin, golden amber color, and luscious seeded crunch without sulfur bleaching.',
    highlights: [
      '100% sulfur-free sun-dried figs',
      'Supports digestion & daily calcium intake',
      'Packed in moisture-barrier airtight jars',
    ],
    nutritionPer100g: {
      energy: '249 kcal',
      fiber: '9.8 g',
      potassium: '680 mg',
    },
    defaultInStock: true,
  },
  {
    id: 'mamra-badam-500g',
    slug: 'kashmiri-mamra-almonds-500g',
    name: 'Kashmiri Mamra Badam (500g)',
    weight: '500g',
    category: 'Dry Fruits & Anjeer',
    badge: 'Heirloom Grade',
    subtitle: 'High-oil heirloom almonds for brain & daily vitality',
    price: 1290,
    compareAtPrice: 1550,
    origin: 'Pampore, Kashmir',
    image: '/images/gift-hamper.jpg',
    description:
      'Authentic non-blanched Kashmiri Mamra Badam retaining over 45% natural almond oil—delivering superior crunch and Vitamin E density.',
    highlights: [
      'High monounsaturated healthy oils',
      'Unbleached, unpolished heirloom kernels',
      'Ideal for soaking overnight & gifting',
    ],
    nutritionPer100g: {
      energy: '598 kcal',
      fiber: '12.2 g',
      potassium: '733 mg',
    },
    defaultInStock: true,
  },
  {
    id: 'iranian-pista-500g',
    slug: 'iranian-akbari-pistachios-500g',
    name: 'Iranian Akbari Pistachios (500g)',
    weight: '500g',
    category: 'Dry Fruits & Anjeer',
    badge: 'Lightly Salted',
    subtitle: 'Naturally opened emerald kernels roasted in small batches',
    price: 780,
    compareAtPrice: 950,
    origin: 'Rafsanjan, Iran',
    image: '/images/hero-dates.jpg',
    description:
      'Long-shell Akbari pistachios slow-roasted with a whisper of pink rock salt—delivering crisp snap, vibrant green kernels, and rich plant protein.',
    highlights: [
      '98%+ naturally opened shells',
      'Dry-roasted without palm or seed oils',
      'High protein & antioxidant content',
    ],
    nutritionPer100g: {
      energy: '562 kcal',
      fiber: '10.3 g',
      potassium: '1025 mg',
    },
    defaultInStock: true,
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

export const BULK_TIERS: BulkTier[] = [
  {
    variety: 'Medina Ajwa (Grade-A)',
    origin: 'Al-Madinah, KSA',
    pack10kg: '₹1,680 / kg',
    pack25kg: '₹1,560 / kg',
    pack100kg: 'Custom Importer Rate',
  },
  {
    variety: 'Safawi Velvet Dates',
    origin: 'Al-Madinah, KSA',
    pack10kg: '₹1,520 / kg',
    pack25kg: '₹1,410 / kg',
    pack100kg: 'Custom Importer Rate',
  },
  {
    variety: 'Jumbo Royal Medjool',
    origin: 'Jordan Valley',
    pack10kg: '₹1,840 / kg',
    pack25kg: '₹1,720 / kg',
    pack100kg: 'Custom Importer Rate',
  },
  {
    variety: 'Kimia Mazafati (Fresh)',
    origin: 'Bam, Iran',
    pack10kg: '₹760 / kg',
    pack25kg: '₹690 / kg',
    pack100kg: 'Custom Importer Rate',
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
