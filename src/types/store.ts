export type PillTone = 'emerald' | 'gold' | 'crimson';

export interface Product {
  id: string;
  slug: string;
  name: string;
  weight: string;
  pillText: string;
  pillTone: PillTone;
  subtitle: string;
  revealNote: string;
  price: number;
  compareAtPrice?: number;
  origin: string;
  image: string;
  description: string;
  highlights: string[];
  tasteProfile: string;
  textureProfile: string;
  bestFor: string;
  nutritionPer100g: {
    energy: string;
    fiber: string;
    potassium: string;
  };
  toggleableStock?: boolean;
  defaultInStock: boolean;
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
