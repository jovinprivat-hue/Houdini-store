export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: number;
  name: string;
  brand: string;
  category: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewsCount: number;
  stock: number;
  isNew: boolean;
  isPromo: boolean;
  isTrending: boolean;
  sizes: string[];
  colors: ProductColor[];
  images: string[];
  description: string;
  details: string[];
}

export interface CartItem extends Product {
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface BrandMeta {
  name: string;
  count: number;
}

export interface CheckoutFormData {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  postalCode: string;
  shippingMethod: 'standard' | 'express';
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
}
