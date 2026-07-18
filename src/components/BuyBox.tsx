"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart-context";
import type { Product } from "@/lib/types";

export default function BuyBox({ product }: { product: Product }) {
  const { addItem } = useCart();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const soldOut = product.stock <= 0;

  function handleAdd() {
    if (soldOut) return;
    addItem(product, qty);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  }

  function handleBuyNow() {
    if (soldOut) return;
    addItem(product, qty);
    router.push("/cart");
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-3">
        <div className="flex items-center overflow-hidden rounded-xl border border-black/[0.14]">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="flex h-[50px] w-11 items-center justify-center text-[20px] text-[#4a4d57] transition hover:bg-[#f4f5f4]"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="w-10 text-center text-[15px] font-bold">{qty}</span>
          <button
            type="button"
            onClick={() => setQty((q) => q + 1)}
            className="flex h-[50px] w-11 items-center justify-center text-[20px] text-[#4a4d57] transition hover:bg-[#f4f5f4]"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          disabled={soldOut}
          className={`flex h-[50px] min-w-[200px] flex-1 items-center justify-center gap-2 rounded-xl text-[15.5px] font-bold text-white transition active:scale-[0.99] disabled:opacity-50 ${
            justAdded ? "bg-emerald-600" : "bg-ink hover:bg-brand"
          }`}
        >
          {soldOut ? (
            "Out of stock"
          ) : justAdded ? (
            "Added to cart ✓"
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
      </div>

      <button
        type="button"
        onClick={handleBuyNow}
        disabled={soldOut}
        className="flex h-[50px] w-full items-center justify-center rounded-xl border border-black/[0.14] bg-white text-[15.5px] font-bold text-brand transition hover:border-brand/50 disabled:opacity-50"
      >
        Buy now
      </button>
    </div>
  );
}
