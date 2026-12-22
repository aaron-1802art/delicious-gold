export type ProductCategory = 'all' | 'ajwa' | 'safawi' | 'combos';

export interface Product {
  id: string;
  slug: string;
  name: string;
  weight: string;
  categoryKey: Exclude<ProductCategory, 'all'>;
  tag: string;
  tagTone: 'green' | 'orange' | 'gold';
  discountBadge?: string;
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
  toggleableStock?: boolean;
  defaultInStock: boolean;
}

export interface ComparisonRow {
  attribute: string;
  ajwa: string;
  safawi: string;
}

export interface BlogArticle {
  id: string;
  day: string;
  month: string;
  year: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  readTime: string;
  paragraphs: string[];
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
