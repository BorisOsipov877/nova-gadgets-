import type { CartItem, Product } from "@/lib/types";

const STORAGE_KEY = "nova-gadgets:cart";

type Listener = () => void;

let items: CartItem[] = [];
const listeners = new Set<Listener>();

function loadFromStorage(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

function persist() {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function emit() {
  for (const listener of listeners) listener();
}

// Hydrate synchronously from localStorage as soon as this module runs in the
// browser, so useSyncExternalStore's client snapshot is correct without an
// effect-driven setState (see react-hooks/set-state-in-effect).
if (typeof window !== "undefined") {
  items = loadFromStorage();
}

export function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getSnapshot(): CartItem[] {
  return items;
}

export function getServerSnapshot(): CartItem[] {
  return [];
}

export function addItem(product: Product, quantity = 1): void {
  const existing = items.find((item) => item.id === product.id);
  items = existing
    ? items.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
      )
    : [
        ...items,
        {
          id: product.id,
          slug: product.slug,
          name: product.name,
          brand: product.brand,
          category: product.category,
          price_cents: product.price_cents,
          currency: product.currency,
          image_url: product.image_url,
          quantity,
        },
      ];
  persist();
  emit();
}

export function removeItem(id: number): void {
  items = items.filter((item) => item.id !== id);
  persist();
  emit();
}

export function updateQuantity(id: number, quantity: number): void {
  if (quantity <= 0) {
    removeItem(id);
    return;
  }
  items = items.map((item) => (item.id === id ? { ...item, quantity } : item));
  persist();
  emit();
}

export function clearCart(): void {
  items = [];
  persist();
  emit();
}
