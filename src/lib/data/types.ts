export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";
export type OrderStatus =
  | "pending"
  | "confirmed"
  | "packed"
  | "shipped"
  | "delivered"
  | "cancelled";
export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";
export type ProductStatus = "draft" | "published";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
  featured: boolean;
}

export interface ProductVariant {
  id: string;
  productId: string;
  color: string;
  colorHex: string;
  size: "2.2" | "2.4" | "2.6" | "2.8";
  material: "Glass" | "Metal" | "Lac" | "Plastic" | "Stone";
  sku: string;
  price: number;
  comparePrice?: number;
  stock: number;
  stockStatus: StockStatus;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  categoryId: string;
  categoryName: string;
  images: string[];
  basePrice: number;
  comparePrice?: number;
  variants: ProductVariant[];
  rating: number;
  reviewCount: number;
  tags: string[];
  status: ProductStatus;
  isFeatured: boolean;
  isTrending: boolean;
  isNewArrival: boolean;
  isBestSeller: boolean;
  metaTitle?: string;
  metaDescription?: string;
  createdAt: string;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
  type: "home" | "work" | "other";
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  addresses: Address[];
  orderCount: number;
  totalSpent: number;
  createdAt: string;
  status: "active" | "blocked";
}

export interface OrderItem {
  productId: string;
  variantId: string;
  productName: string;
  variantLabel: string;
  image: string;
  price: number;
  quantity: number;
  total: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  items: OrderItem[];
  shippingAddress: Address;
  subtotal: number;
  shippingCharge: number;
  discount: number;
  total: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: string;
  timeline: { status: OrderStatus; date: string; note?: string }[];
  createdAt: string;
  updatedAt: string;
}
