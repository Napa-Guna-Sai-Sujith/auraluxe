export type Currency = 'INR' | 'USD' | 'EUR' | 'GBP' | 'JPY';

export interface Spec {
  key: string;
  value: string;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface Product {
  id: string;
  name: string;
  tagline?: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  category: string;
  image: string;
  additionalImages?: string[];
  brand: string;
  inStock: boolean;
  stockQuantity: number;
  featured: boolean;
  isNew?: boolean;
  tags: string[];
  specs?: Spec[];
  salesCount: number;
  availableSizes?: string[];
  availableColors?: { name: string; hex: string }[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  iconName: string; // Used to pick Lucide icon
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: { name: string; hex: string };
}

export interface OrderItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  image: string;
  selectedSize?: string;
  selectedColor?: string;
}

export type OrderStatus = 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';

export interface Order {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  paymentMethod: 'Credit Card' | 'Apple Pay' | 'PayPal' | 'Cash on Delivery';
  status: OrderStatus;
  date: string;
  trackingNumber?: string;
}

export interface PromoCode {
  code: string;
  discountPercent: number;
  active: boolean;
  description: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  message?: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

export type AppView = 
  | 'start' 
  | 'categories' 
  | 'shop' 
  | 'product-detail' 
  | 'cart' 
  | 'checkout' 
  | 'wishlist' 
  | 'admin' 
  | 'order-success' 
  | 'orders-history'
  | 'order-tracking';
