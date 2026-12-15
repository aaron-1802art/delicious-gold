export type ProductCategory =
  | 'All'
  | 'Royal Dates'
  | 'Dry Fruits'
  | 'Saffron & Honey'
  | 'Gift Hampers';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export interface WeightOption {
  label: string;
  price: number;
  mrp: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: Exclude<ProductCategory, 'All'>;
  origin: string;
  badge?: string;
  rating: number;
  reviewCount: number;
  image: string;
  accentGradient: string;
  description: string;
  highlights: string[];
  nutritionPer100g: {
    energy: string;
    fiber: string;
    potassium: string;
    sugarNote: string;
  };
  variants: WeightOption[];
  bestseller?: boolean;
}

export interface CartItem {
  productId: string;
  variantLabel: string;
  unitPrice: number;
  unitMrp: number;
  quantity: number;
}

export interface OrderRecord {
  orderId: string;
  customerName: string;
  phone: string;
  city: string;
  paymentMethod: 'COD' | 'UPI' | 'CARD';
  total: number;
  itemsCount: number;
  createdAt: string;
}
