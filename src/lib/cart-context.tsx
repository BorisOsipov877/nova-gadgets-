"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { CartItem, Product } from "@/lib/types";
import * as cartStore from "@/lib/cart-store";

interface CartApi {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalCents: number;
}

export function useCart(): CartApi {
  const items = useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
    cartStore.getServerSnapshot
  );

  const totalItems = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);
  const totalCents = useMemo(
    () => items.reduce((sum, item) => sum + item.price_cents * item.quantity, 0),
    [items]
  );

  return {
    items,
    addItem: cartStore.addItem,
    removeItem: cartStore.removeItem,
    updateQuantity: cartStore.updateQuantity,
    clearCart: cartStore.clearCart,
    totalItems,
    totalCents,
  };
}
