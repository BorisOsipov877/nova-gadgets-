export interface Product {
  id: number;
  slug: string;
  name: string;
  brand: string;
  tagline: string;
  description: string;
  price_cents: number;
  compare_at_cents: number | null;
  currency: string;
  category: string;
  image_url: string;
  badge: string | null;
  rating: number;
  review_count: number;
  featured: boolean;
  stock: number;
  created_at: string;
}

export interface CartItem {
  id: number;
  slug: string;
  name: string;
  brand: string;
  category: string;
  price_cents: number;
  currency: string;
  image_url: string;
  quantity: number;
}

export interface OrderItem {
  name: string;
  price_cents: number;
  quantity: number;
}

export type OrderStatus = "paid" | "failed";

export interface Order {
  id: string;
  stripe_session_id: string;
  customer_email: string | null;
  items: OrderItem[];
  subtotal_cents: number;
  currency: string;
  status: OrderStatus;
  created_at: string;
}
