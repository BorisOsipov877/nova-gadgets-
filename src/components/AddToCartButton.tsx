"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import type { Product } from "@/lib/types";

interface AddToCartButtonProps {
  product: Product;
  quantity?: number;
  className?: string;
  variant?: "full" | "icon";
}

export default function AddToCartButton({
  product,
  quantity = 1,
  className = "",
  variant = "full",
}: AddToCartButtonProps) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const soldOut = product.stock <= 0;

  function handleClick(event: React.MouseEvent) {
    event.preventDefault();
    if (soldOut) return;
    addItem(product, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  }

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={handleClick}
        disabled={soldOut}
        aria-label={`Add ${product.name} to cart`}
        className={`flex h-10 w-10 items-center justify-center rounded-full text-white shadow-sm transition active:scale-95 disabled:opacity-40 ${
          justAdded ? "bg-emerald-600" : "bg-ink hover:bg-brand"
        } ${className}`}
      >
        {justAdded ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M12 5v14M5 12h14" />
          </svg>
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={soldOut}
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-6 py-3.5 text-[15.5px] font-bold text-white transition hover:bg-brand active:scale-[0.99] disabled:opacity-50 ${className}`}
    >
      {soldOut ? (
        "Out of Stock"
      ) : justAdded ? (
        "Added ✓"
      ) : (
        <>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
            <path d="M6 6h15l-1.5 9h-12z" />
            <path d="M6 6 5 3H2" />
            <circle cx="9" cy="20" r="1.4" />
            <circle cx="18" cy="20" r="1.4" />
          </svg>
          Add to cart
        </>
      )}
    </button>
  );
}
