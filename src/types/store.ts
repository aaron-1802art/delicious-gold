export type ProductCategory =
  | 'All'
  | 'Arabian Dates'
  | 'Dry Fruits & Anjeer'
  | 'Combos & Hampers';

export interface Product {
  id: string;
  slug: string;
  name: string;
  weight: string;
  category: Exclude<ProductCategory, 'All'>;
  badge: string;
  subtitle: string;
  price: number;
  compareAtPrice?: number;
  origin: string;
  image: string;
  description: string;
  highlights: string[];
  nutritionPer100g: {
    energy: string;
    fiber: string;
    potassium: string;
  };
  isSignature?: boolean;
  toggleableStock?: boolean;
  defaultInStock: boolean;
}

export interface ComparisonRow {
  attribute: string;
  ajwa: string;
  safawi: string;
}

export interface BulkTier {
  variety: string;
  origin: string;
  pack10kg: string;
  pack25kg: string;
  pack100kg: string;
}

export interface CartItem {
  productId: string;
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

export type InquiryMode = 'corporate' | 'wholesale' | 'contact' | 'notify';
export type PolicyKey = 'privacy' | 'terms' | 'refund' | 'shipping';
