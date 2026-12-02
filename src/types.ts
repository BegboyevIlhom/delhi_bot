import type { LucideIcon } from "lucide-react";

export type CategorySlug =
  | "kiyim-va-matolar"
  | "kosmetika-va-parvarish"
  | "xushboy-tutatqilar"
  | "ayurveda-va-salomatlik"
  | "choy-va-ziravorlar"
  | "taqinchoqlar"
  | "uy-uchun-mahsulotlar"
  | "sovga-toplamlari";

export interface Category {
  slug: CategorySlug;
  name: string;
  icon: LucideIcon;
  /** Kategoriya sahifasidagi qisqa tavsif (SEO uchun ham ishlatiladi) */
  blurb: string;
}

export interface Product {
  slug: string;
  name: string;
  category: CategorySlug;
  /** Narx — raqam sifatida, formatlash formatPrice() orqali */
  price: number;
  /** Chegirmadan oldingi narx; bo'lsa, chegirma foizi hisoblanadi */
  oldPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  /** Rasm uchun ma'noli alt matni */
  alt: string;
  tag?: string;
  inStock: boolean;
  description: string;
  /** Mahsulot sahifasidagi xususiyatlar jadvali */
  specs: { label: string; value: string }[];
}
