"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type CartItem = {
  /** Unique per product + colour + add-ons, so two configurations are two lines. */
  key: string;
  productId: number;
  slug: string;
  name: string;
  /** Unit price shown in the cart. The server recalculates it at checkout. */
  price: number | null;
  qty: number;
  color?: string;
  addons?: string[];
  /** Human-readable choices, e.g. "Magenta · Robotic arm". */
  detail?: string;
};

export type NewCartItem = Omit<CartItem, "qty" | "key">;

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  add: (item: NewCartItem, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "nextgen-cart-v2";

export function lineKey(item: Pick<CartItem, "productId" | "color" | "addons">): string {
  return [item.productId, item.color ?? "", [...(item.addons ?? [])].sort().join("+")].join("|");
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setItems(JSON.parse(raw));
      } else {
        // Carry over a cart saved by the earlier version of the site.
        const old = localStorage.getItem("nextgen-cart-v1");
        if (old) setItems((JSON.parse(old) as CartItem[]).map((i) => ({ ...i, key: lineKey(i) })));
      }
    } catch {
      /* storage unavailable */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable */
    }
  }, [items, loaded]);

  const add = useCallback((item: NewCartItem, qty = 1) => {
    const key = lineKey(item);
    setItems((prev) => {
      if (prev.some((i) => i.key === key)) {
        return prev.map((i) => (i.key === key ? { ...i, qty: Math.min(i.qty + qty, 99) } : i));
      }
      return [...prev, { ...item, key, qty }];
    });
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setItems((prev) =>
      prev.map((i) => (i.key === key ? { ...i, qty: Math.max(0, Math.min(qty, 99)) } : i)).filter((i) => i.qty > 0),
    );
  }, []);

  const remove = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((n, i) => n + i.qty, 0);
    const subtotal = items.reduce((n, i) => n + (i.price ?? 0) * i.qty, 0);
    return { items, count, subtotal, add, setQty, remove, clear };
  }, [items, add, setQty, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
