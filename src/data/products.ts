import type { BlogArticle, ComparisonRow, Product } from '../types/store';

export const SIGNATURE_PRODUCTS: Product[] = [
  {
    id: 'ajwa-500g',
    slug: 'ajwa-dates-500g',
    name: 'Ajwa Dates (500g)',
    weight: '500g',
    categoryKey: 'ajwa',
    tag: 'Bestseller',
    tagTone: 'green',
    subtitle: 'Madinah Origin · Soft & Naturally Sweet',
    price: 1050,
    origin: 'Al-Madinah, Saudi Arabia',
    image: '/images/ajwa-jar.jpg',
    description:
      'Cultivated in heritage Al-Madinah palm groves and hand-graded for plumpness, velvety dark skin, and delicate caramel-plum sweetness. Zero added sugar or glucose syrup.',
    highlights: [
      '100% single-origin Al-Madinah Grade-A harvest',
      'Naturally soft, tender pulp rich in fiber & potassium',
      'Hygienically packed in an airtight sealed jar',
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
    tag: 'Fresh Lot',
    tagTone: 'gold',
    subtitle: 'Fresh Arabian Khajur · Rich & Chewy',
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
    tagTone: 'orange',
    discountBadge: 'Save ₹100',
    subtitle: 'Twin Pack Value · Two 500g Jars',
    price: 2000,
    compareAtPrice: 2100,
    origin: 'Al-Madinah, Saudi Arabia',
    image: '/images/gift-hamper.jpg',
    description:
      'Two 500g signature jars of Medina Ajwa Dates packed together for households, festive hosting, and thoughtful gifting—delivering instant ₹100 savings.',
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
    defaultInStock: true,
  },
];

export const HERO_SLIDES = [
  {
    id: 'slide-1',
    kicker: 'Direct Importer & D2C Store',
    headlineTop: 'Best of Authentic',
    headlineHighlight: 'Arabian Dates in India',
    description:
      'Hand-graded Madinah Ajwa and Safawi Khajoor—naturally sweet, zero added sugar glaze, supplied fresh to families, corporate buyers, and retail distributors.',
    image: '/images/hero-dates.jpg',
    badge: 'New Season Harvest',
  },
  {
    id: 'slide-2',
    kicker: 'B2B & Retail Supply Authority',
    headlineTop: 'Madinah Ajwa',
    headlineHighlight: 'Soft & Pure Reserve',
    description:
      '500g hygienic jars and 10kg–500kg+ wholesale cartons dispatched Pan-India within 24 hours with lab-tested FSSAI compliance.',
    image: '/images/ajwa-jar.jpg',
    badge: 'Grade-A Hand Graded',
  },
  {
    id: 'slide-3',
    kicker: 'Festive & Corporate Hampers',
    headlineTop: 'Twin Packs &',
    headlineHighlight: 'Bulk Gifting Boxes',
    description:
      'Custom-branded corporate gift boxes and 1kg Twin Value Combos crafted for weddings, Diwali, Eid, and executive hospitality.',
    image: '/images/gift-hamper.jpg',
    badge: 'Save ₹100 on Combos',
  },
];

export const CATEGORY_ITEMS = [
  {
    id: 'ajwa' as const,
    title: 'Ajwa Dates',
    sub: '500g · ₹1,050',
    image: '/images/ajwa-jar.jpg',
    action: 'category' as const,
  },
  {
    id: 'safawi' as const,
    title: 'Safawi Khajur',
    sub: '500g · ₹1,050',
    image: '/images/hero-dates.jpg',
    action: 'category' as const,
  },
  {
    id: 'combos' as const,
    title: '1kg Value Combos',
    sub: 'Twin Pack · ₹2,000',
    image: '/images/gift-hamper.jpg',
    action: 'category' as const,
  },
  {
    id: 'gifting' as const,
    title: 'Corporate Hampers',
    sub: 'MOQ 25 Boxes+',
    image: '/images/gift-hamper.jpg',
    action: 'corporate' as const,
  },
  {
    id: 'wholesale' as const,
    title: 'Wholesale Cartons',
    sub: '10kg – 500kg Trade',
    image: '/images/hero-dates.jpg',
    action: 'wholesale' as const,
  },
];

export const PROMO_BANNERS = [
  {
    id: 'promo-1',
    badge: 'Bestseller Jar',
    title: 'Madinah Ajwa: Soft & Pure',
    cta: 'Shop Ajwa',
    bgClass: 'bg-[#FFF0CA]',
    badgeClass: 'bg-[#6AAF50] text-white',
    image: '/images/ajwa-jar.jpg',
    target: 'ajwa' as const,
  },
  {
    id: 'promo-2',
    badge: 'Save ₹100 Today',
    title: '1kg Ajwa Twin Pack Combo',
    cta: 'Shop Combo',
    bgClass: 'bg-[#FFE7B3]',
    badgeClass: 'bg-[#FE8F00] text-white',
    image: '/images/gift-hamper.jpg',
    target: 'combos' as const,
  },
  {
    id: 'promo-3',
    badge: 'Bulk Trade Rates',
    title: 'Wholesale & Corporate Supply',
    cta: 'Enquire Now',
    bgClass: 'bg-[#EBF6E6]',
    badgeClass: 'bg-[#3F730A] text-white',
    image: '/images/hero-dates.jpg',
    target: 'wholesale' as const,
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
    attribute: 'Color & Grade',
    ajwa: 'Deep matte-ebony with fine natural creases (Al-Madinah Grade A)',
    safawi: 'Dark mahogany-black with glossy skin (Sorted Fresh Lot)',
  },
  {
    attribute: 'Best For',
    ajwa: 'Morning wellness, gifting & gentle palates',
    safawi: 'Active energy, chai pairing & bold flavor',
  },
];

export const SUPPLY_CITIES = [
  'Delhi NCR',
  'Mumbai',
  'Bengaluru',
  'Hyderabad',
  'Ahmedabad',
  'Chennai',
  'Pune',
  'Kolkata',
  'Jaipur',
  'Surat',
  'Chandigarh',
  'Lucknow',
  'Indore',
  'Kochi',
  'Nagpur',
  'Dehradun',
  'Goa',
  'Patna',
  'Guwahati',
  'Noida & Gurugram',
];

export const TESTIMONIALS = [
  {
    id: 'rev-1',
    name: 'Imran Qureshi',
    city: 'Mumbai',
    initials: 'IQ',
    product: 'Ajwa Dates (500g)',
    quote:
      'Genuinely soft Medina Ajwa with zero artificial sugar glaze. The jar arrived sealed tight and tasted freshly harvested.',
  },
  {
    id: 'rev-2',
    name: 'Meera Krishnan',
    city: 'Bengaluru',
    initials: 'MK',
    product: 'Safawi Dates (500g)',
    quote:
      'Safawi has such a deep caramel chew. My family switched from processed sweets to two dates with evening tea.',
  },
  {
    id: 'rev-3',
    name: 'Tariq Hospitality',
    city: 'New Delhi',
    initials: 'TH',
    product: 'Corporate Order · 150 Packs',
    quote:
      'Ordered festive corporate packs through Delicious Gold. Every box had uniform grading and prompt Pan-India delivery.',
  },
  {
    id: 'rev-4',
    name: 'Rohan Malhotra',
    city: 'Pune',
    initials: 'RM',
    product: 'Ajwa Combo (1kg)',
    quote:
      'The 1kg twin pack is unbeatable value. Clean moisture lock and quick delivery right to our doorstep.',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'blog-1',
    day: '14',
    month: 'Dec',
    year: '2026',
    category: 'Buyer Guide',
    title: 'How to Identify Authentic Madinah Ajwa Dates Before Ordering Online',
    excerpt:
      'Learn the visual grain marks, natural sweetness balance, and cold-chain storage checks that separate pure Medina Ajwa from sugar-glazed imitations.',
    image: '/images/ajwa-jar.jpg',
    readTime: '3 min read',
    paragraphs: [
      'Authentic Ajwa dates cultivated in Al-Madinah display fine matte creases across a dark, almost-ebony skin—never an oily or syrupy outer coating.',
      'Lower-grade imitations are frequently dipped in liquid glucose to appear glossy and artificially plump. When tasted, genuine Ajwa offers balanced caramel-plum notes that dissolve softly without leaving sticky syrup on your fingers.',
      'At Delicious Gold, every 500g jar is sealed from temperature-controlled lots without preservatives or sugar glazing, guaranteeing true harvest flavor across India.',
    ],
  },
  {
    id: 'blog-2',
    day: '28',
    month: 'Nov',
    year: '2026',
    category: 'Nutrition & Pairing',
    title: 'Ajwa vs. Safawi Khajoor: Which Arabian Date Suits Your Daily Routine?',
    excerpt:
      'Both hail from Al-Madinah orchards, yet their chew, sweetness curve, and culinary pairings serve distinct palates and wellness goals.',
    image: '/images/hero-dates.jpg',
    readTime: '4 min read',
    paragraphs: [
      'Ajwa Dates are prized for their delicate, rounded honey sweetness and tender pulp—making them ideal for morning rituals, seniors, and thoughtful wellness gifting.',
      'Safawi Dates carry a firmer, richer chew with toasted brown-sugar depth, loved by athletes, chai drinkers, and households seeking natural afternoon energy.',
      'Keeping both jars on hand—or opting for the 1kg Ajwa Combo—gives families pure, unrefined sweetness throughout every season.',
    ],
  },
  {
    id: 'blog-3',
    day: '10',
    month: 'Nov',
    year: '2026',
    category: 'Wholesale & Gifting',
    title: 'Why Indian Corporates Are Replacing Mithai With Pure Arabian Dates',
    excerpt:
      'Zero-refinement luxury packaging, long shelf life without refrigeration headaches, and universal dietary appeal drive festive gifting demand.',
    image: '/images/gift-hamper.jpg',
    readTime: '3 min read',
    paragraphs: [
      'Unlike dairy-based festive sweets that spoil within days of transit, vacuum-sealed Arabian dates stay farm-fresh across multi-city Indian dispatches.',
      'Our corporate and wholesale clients order 25 to 500+ branded boxes for Diwali, Eid, weddings, and executive onboarding—combining nutritional integrity with memorable presentation.',
      'Submit an inquiry directly through our Bulk Desk to receive tiered wholesale quotes, GST invoicing, and sample packs.',
    ],
  },
];
