"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useTransition } from "react";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/format";
import { createCheckoutSession } from "@/app/actions";
import ProductImagePlaceholder from "@/components/ProductImagePlaceholder";

const FREE_SHIPPING_THRESHOLD_CENTS = 5000;

const TRUST = [
  "Free 2-day shipping across the USA",
  "30-day free returns, prepaid label",
  "Price shown in USD — no hidden fees",
];

const PAYMENTS = ["VISA", "Mastercard", "AMEX", "Apple Pay", "Google Pay"];

export default function CartPage() {
  const { items, updateQuantity, removeItem, clearCart, totalCents } = useCart();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleCheckout() {
    setError(null);
    startTransition(async () => {
      try {
        await createCheckoutSession(items.map((item) => ({ id: item.id, quantity: item.quantity })));
      } catch (err) {
        setError(err instanceof Error ? err.message : "Couldn't start checkout. Please try again.");
      }
    });
  }

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#eef2fb] text-brand">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
            <path d="M6 6h15l-1.5 9h-12z" />
            <path d="M6 6 5 3H2" />
            <circle cx="9" cy="20" r="1.4" />
            <circle cx="18" cy="20" r="1.4" />
          </svg>
        </div>
        <h1 className="text-[26px] font-extrabold tracking-tight">Your cart is empty</h1>
        <p className="mt-3 text-[#6a6d77]">Add products from the shop to check out.</p>
        <Link
          href="/#catalog"
          className="mt-8 inline-flex items-center justify-center rounded-xl bg-ink px-6 py-3.5 text-[15px] font-semibold text-white transition hover:bg-brand"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  const currency = items[0]?.currency ?? "usd";
  const qualifiesFreeShipping = totalCents >= FREE_SHIPPING_THRESHOLD_CENTS;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD_CENTS - totalCents);
  const progress = Math.min(100, (totalCents / FREE_SHIPPING_THRESHOLD_CENTS) * 100);

  return (
    <div className="mx-auto max-w-[1240px] px-5 py-8 sm:px-7">
      <div className="mb-3 flex items-center gap-2 text-[13px] text-[#9a9da6]">
        <Link href="/" className="transition hover:text-brand">
          Home
        </Link>
        <span>/</span>
        <span className="font-semibold text-ink">Cart</span>
      </div>
      <h1 className="text-[30px] font-extrabold tracking-tight">
        Your cart <span className="font-semibold text-[#9a9da6]">({totalItems} {totalItems === 1 ? "item" : "items"})</span>
      </h1>

      {/* Free-shipping meter */}
      <div className="mt-5 flex items-center gap-3.5 rounded-2xl border border-brand/15 bg-[#eef2fb] px-4 py-4">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1.9" className="flex-none">
          <rect x="1" y="6" width="14" height="11" rx="1.5" />
          <path d="M15 9h4l3 3v5h-7z" />
          <circle cx="6" cy="18" r="1.6" />
          <circle cx="18" cy="18" r="1.6" />
        </svg>
        <div className="flex-1">
          <div className="text-[13.5px] font-bold text-[#1e3a8a]">
            {qualifiesFreeShipping
              ? "Your order qualifies for FREE 2-day shipping 🎉"
              : `Add ${formatPrice(remaining, currency)} more for FREE 2-day shipping`}
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded bg-[#d5e0f7]">
            <span className="block h-full rounded bg-brand transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_372px] lg:items-start">
        {/* Items */}
        <div className="flex flex-col gap-3.5">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 rounded-2xl border border-black/[0.1] bg-white p-4"
            >
              <Link
                href={`/product/${item.id}`}
                className="relative h-24 w-24 flex-none overflow-hidden rounded-xl bg-[#f4f5f4]"
              >
                {item.image_url ? (
                  <Image src={item.image_url} alt={item.name} fill sizes="96px" className="object-cover" />
                ) : (
                  <ProductImagePlaceholder category={item.category} />
                )}
              </Link>

              <div className="min-w-0 flex-1">
                <div className="flex justify-between gap-4">
                  <div>
                    <div className="mb-0.5 text-[12px] font-semibold uppercase tracking-wide text-[#9a9da6]">
                      {item.brand}
                    </div>
                    <Link
                      href={`/product/${item.id}`}
                      className="text-[16px] font-bold leading-snug transition hover:text-brand"
                    >
                      {item.name}
                    </Link>
                    <div className="mt-2 text-[12.5px] font-semibold text-[#16a34a]">✓ In stock · ships free</div>
                  </div>
                  <div className="flex-none text-right">
                    <div className="text-[18px] font-extrabold tracking-tight">
                      {formatPrice(item.price_cents * item.quantity, item.currency)}
                    </div>
                    {item.quantity > 1 && (
                      <div className="mt-0.5 text-[12px] text-[#9a9da6]">
                        {formatPrice(item.price_cents, item.currency)} each
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-3.5 flex items-center justify-between">
                  <div className="flex items-center overflow-hidden rounded-[10px] border border-black/[0.14]">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="flex h-[38px] w-9 items-center justify-center text-[18px] text-[#4a4d57] transition hover:bg-[#f4f5f4]"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="w-9 text-center text-[14px] font-bold">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="flex h-[38px] w-9 items-center justify-center text-[18px] text-[#4a4d57] transition hover:bg-[#f4f5f4]"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="text-[13px] font-semibold text-[#8a8d96] transition hover:text-[#dc2626]"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="mt-1 flex items-center justify-between">
            <Link
              href="/#catalog"
              className="inline-flex items-center gap-2 text-[14px] font-bold text-brand"
            >
              ← Continue shopping
            </Link>
            <button
              type="button"
              onClick={clearCart}
              className="text-[13px] font-semibold text-[#9a9da6] transition hover:text-[#dc2626]"
            >
              Clear cart
            </button>
          </div>
        </div>

        {/* Summary */}
        <aside className="flex flex-col gap-4 lg:sticky lg:top-24">
          <div className="rounded-2xl border border-black/[0.1] bg-white p-6">
            <div className="mb-4 text-[17px] font-extrabold tracking-tight">Order summary</div>
            <div className="flex flex-col gap-3 text-[14px]">
              <div className="flex justify-between">
                <span className="text-[#6a6d77]">Subtotal</span>
                <span className="font-bold">{formatPrice(totalCents, currency)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6a6d77]">Shipping</span>
                <span className="font-bold text-[#16a34a]">FREE</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6a6d77]">Sales tax</span>
                <span className="font-semibold text-[#8a8d96]">Calculated at checkout</span>
              </div>
            </div>
            <div className="mt-4 flex items-baseline justify-between border-t border-black/[0.1] pt-4">
              <span className="text-[16px] font-extrabold">Total</span>
              <span className="text-[24px] font-extrabold tracking-tight">{formatPrice(totalCents, currency)}</span>
            </div>

            {error && <p className="mt-3 text-[13px] font-medium text-red-600">{error}</p>}

            <button
              type="button"
              onClick={handleCheckout}
              disabled={isPending}
              className="mt-4 flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-ink text-[16px] font-bold text-white transition hover:bg-brand disabled:opacity-60"
            >
              {isPending ? (
                "Redirecting…"
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="4" y="10" width="16" height="10" rx="2" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </svg>
                  Checkout securely
                </>
              )}
            </button>
            <div className="mt-3 flex items-center justify-center gap-1.5 text-[12px] text-[#8a8d96]">
              Encrypted checkout · powered by Stripe
            </div>
          </div>

          <div className="flex flex-col gap-2.5 px-1">
            {TRUST.map((line) => (
              <div key={line} className="flex items-center gap-2.5 text-[13px] text-[#5a5d67]">
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#16a34a"
                  strokeWidth="2.2"
                  className="flex-none"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="m8.5 12 2.5 2.5 4.5-5" />
                </svg>
                {line}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 px-1">
            {PAYMENTS.map((method) => (
              <span
                key={method}
                className="rounded-md border border-black/[0.12] bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#6a6d77]"
              >
                {method}
              </span>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
