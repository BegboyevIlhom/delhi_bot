import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { products } from "../data/catalog";
import type { Product } from "../types";

/**
 * TUZATISH: original kodda savat faqat `useState(0)` hisoblagich edi —
 * nechta bosilganini sanaydi, lekin ichida nima borligini bilmaydi.
 * Endi to'liq savat: mahsulotlar, miqdorlar, jami summa va localStorage.
 */

export interface CartLine {
  slug: string;
  qty: number;
}

interface ShopState {
  cart: CartLine[];
  favorites: string[];
  cartCount: number;
  cartTotal: number;
  cartItems: { product: Product; qty: number }[];
  addToCart: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  removeFromCart: (slug: string) => void;
  clearCart: () => void;
  toggleFavorite: (slug: string) => void;
  isFavorite: (slug: string) => boolean;
}

const ShopContext = createContext<ShopState | null>(null);

const CART_KEY = "delhi-shop:cart";
const FAV_KEY = "delhi-shop:favorites";

/** localStorage ba'zi kontekstlarda xato beradi — shuning uchun try/catch */
function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* saqlash imkoni bo'lmasa — jim o'tamiz, sayt ishlashda davom etadi */
  }
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>(() => load(CART_KEY, []));
  const [favorites, setFavorites] = useState<string[]>(() => load(FAV_KEY, []));

  useEffect(() => save(CART_KEY, cart), [cart]);
  useEffect(() => save(FAV_KEY, favorites), [favorites]);

  const addToCart = useCallback((slug: string, qty = 1) => {
    setCart((prev) => {
      const found = prev.find((l) => l.slug === slug);
      if (found) {
        return prev.map((l) =>
          l.slug === slug ? { ...l, qty: Math.min(l.qty + qty, 99) } : l,
        );
      }
      return [...prev, { slug, qty }];
    });
  }, []);

  const setQty = useCallback((slug: string, qty: number) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((l) => l.slug !== slug)
        : prev.map((l) =>
            l.slug === slug ? { ...l, qty: Math.min(qty, 99) } : l,
          ),
    );
  }, []);

  const removeFromCart = useCallback((slug: string) => {
    setCart((prev) => prev.filter((l) => l.slug !== slug));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleFavorite = useCallback((slug: string) => {
    setFavorites((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug],
    );
  }, []);

  const value = useMemo<ShopState>(() => {
    const cartItems = cart
      .map((line) => {
        const product = products.find((p) => p.slug === line.slug);
        return product ? { product, qty: line.qty } : null;
      })
      .filter((x): x is { product: Product; qty: number } => x !== null);

    return {
      cart,
      favorites,
      cartItems,
      cartCount: cart.reduce((sum, l) => sum + l.qty, 0),
      cartTotal: cartItems.reduce(
        (sum, { product, qty }) => sum + product.price * qty,
        0,
      ),
      addToCart,
      setQty,
      removeFromCart,
      clearCart,
      toggleFavorite,
      isFavorite: (slug: string) => favorites.includes(slug),
    };
  }, [cart, favorites, addToCart, setQty, removeFromCart, clearCart, toggleFavorite]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop(): ShopState {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop ShopProvider ichida ishlatilishi kerak");
  return ctx;
}
