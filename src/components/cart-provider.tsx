"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { CatalogProduct } from "@/lib/catalog";
import { apiUrl, storeImage } from "@/lib/catalog";

export type CartState = {
  id: string;
  items: Array<{
    sku: string;
    slug: string;
    name_ar: string;
    price: number;
    qty: number;
    grind: string;
    roast?: string;
    roast_label?: string;
    images: string[];
    line_total: number;
  }>;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  free_shipping_over: number;
  shipping_flat: number;
};

type CartContextValue = {
  cart: CartState | null;
  suggestions: CatalogProduct[];
  loading: boolean;
  pendingKey: string | null;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (sku: string, grind: string, qty?: number, roast?: string) => Promise<void>;
  setQty: (sku: string, grind: string, qty: number, roast?: string) => Promise<void>;
  refresh: () => Promise<void>;
  flash: number;
};

const CartContext = createContext<CartContextValue | null>(null);

function withStoreImages(cart: CartState): CartState {
  return {
    ...cart,
    items: cart.items.map((item) => ({ ...item, images: item.images.map(storeImage) })),
  };
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartState | null>(null);
  const [suggestions, setSuggestions] = useState<CatalogProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [pendingKey, setPendingKey] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [flash, setFlash] = useState(0);

  const loadSuggestions = useCallback(async (id: string) => {
    const res = await fetch(apiUrl(`/api/v1/cart/${id}/suggestions`), { cache: "no-store" });
    if (res.ok) {
      const data = (await res.json()) as { products: CatalogProduct[] };
      setSuggestions(
        data.products.map((product) => ({ ...product, images: product.images.map(storeImage) })),
      );
    }
  }, []);

  const refresh = useCallback(async () => {
    const id = localStorage.getItem("kobecup_cart");
    if (!id) {
      setLoading(false);
      return;
    }
    try {
      const res = await fetch(apiUrl(`/api/v1/cart/${id}`), { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as CartState;
        setCart(withStoreImages(data));
        await loadSuggestions(data.id);
      }
    } finally {
      setLoading(false);
    }
  }, [loadSuggestions]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const add = useCallback(
    async (sku: string, grind: string, qty = 1, roast = "") => {
      const key = `${sku}-${grind}-${roast}`;
      setPendingKey(key);
      try {
        const cartId = localStorage.getItem("kobecup_cart");
        const res = await fetch(apiUrl("/api/v1/cart"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ cart_id: cartId, sku, grind, roast, qty }),
        });
        const data = (await res.json()) as CartState;
        localStorage.setItem("kobecup_cart", data.id);
        setCart(withStoreImages(data));
        setFlash(Date.now());
        setOpen(true);
        await loadSuggestions(data.id);
      } finally {
        setPendingKey(null);
      }
    },
    [loadSuggestions],
  );

  const setQty = useCallback(
    async (sku: string, grind: string, qty: number, roast = "") => {
      const id = localStorage.getItem("kobecup_cart");
      if (!id) return;
      const key = `${sku}-${grind}-${roast}`;
      setPendingKey(key);
      try {
        const res = await fetch(apiUrl(`/api/v1/cart/${id}`), {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sku, grind, roast, qty }),
        });
        const data = (await res.json()) as CartState;
        setCart(withStoreImages(data));
        await loadSuggestions(data.id);
      } finally {
        setPendingKey(null);
      }
    },
    [loadSuggestions],
  );

  const value = useMemo(
    () => ({ cart, suggestions, loading, pendingKey, open, setOpen, add, setQty, refresh, flash }),
    [cart, suggestions, loading, pendingKey, open, add, setQty, refresh, flash],
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart outside provider");
  return ctx;
}
