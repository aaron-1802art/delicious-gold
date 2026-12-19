export interface Product {
  id: string;
  slug: string;
  name: string;
  weight: string;
  origin: string;
  coordinates: string;
  tag: string;
  subtitle: string;
  price: number;
  compareAtPrice?: number;
  image: string;
  description: string;
  highlights: string[];
  tasteNote: string;
  textureNote: string;
  profileNote: string;
  pairedWith: string;
  sweetnessScore: number; // 1..10
  chewScore: number; // 1..10
  nutritionPer100g: {
    energy: string;
    fiber: string;
    potassium: string;
  };
  toggleableStock?: boolean;
  defaultInStock: boolean;
}

export interface OriginChapterItem {
  index: string;
  meta: string;
  title: string;
  italicTitle: string;
  caption: string;
  image: string;
  speed: number;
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
export type ComparisonDimension = 'sweetness' | 'texture' | 'profile' | 'pairing';
