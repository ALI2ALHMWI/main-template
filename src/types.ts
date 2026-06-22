import type { CSSProperties } from 'react';

export type Language = 'ar' | 'en';
export type Theme = 'light' | 'dark';
export type View = 'home' | 'catalog' | 'product' | 'builder' | 'checkout' | 'reminders' | 'trending' | 'hot_offer';

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface Occasion {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  emoji: string;
  tags: string[];
  image: string;
}

export interface Product {
  id: number;
  slug: string;
  name: LocalizedText;
  description: LocalizedText;
  price: number;
  image: string;
  category: LocalizedText;
  brand: string;
  occasions: string[];
  isNew?: boolean;
  options?: LocalizedText[];
}

export interface WrappingStyle {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  price: number;
  image: string;
  colorName: LocalizedText;
}

export interface CardTemplate {
  id: string;
  name: LocalizedText;
  backgroundStyle: CSSProperties;
  textColor: string;
  fontFamily: 'font-sans' | 'font-serif';
  ornament: string;
}

export interface GiftBoxItem {
  product: Product;
  quantity: number;
  engravingText?: string;
  specialNotes?: string;
}

export interface OrderDetails {
  senderName: string;
  senderPhone: string;
  recipientName: string;
  recipientPhone: string;
  deliveryDate: string;
  deliveryCity: string;
  deliveryAddress: string;
  paymentMethod: 'transfer' | 'cod' | 'card';
}

export interface GiftBoxState {
  occasion: Occasion | null;
  items: GiftBoxItem[];
  wrapping: WrappingStyle | null;
  cardTemplate: CardTemplate | null;
  cardTo: string;
  cardFrom: string;
  cardMessage: string;
  orderDetails: OrderDetails;
}
