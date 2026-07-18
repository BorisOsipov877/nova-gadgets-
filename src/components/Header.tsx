"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";

const NAV = ["Audio", "Wearables", "Accessories", "Computers"];

export default function Header() {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-black/[0.08] bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center gap-8 px-5 sm:px-7">
        <Link href="/" className="flex items-center gap-2 text-[22px] font-extrabold tracking-tight">
          <span className="inline-block h-3 w-3 rounded-full bg-brand" />
          Nova
        </Link>

        <nav className="hidden items-center gap-6 text-[14.5px] font-medium text-[#3a3d47] md:flex">
          {NAV.map((item) => (
            <Link
              key={item}
              href={`/?category=${encodeURIComponent(item)}#catalog`}
              className="transition hover:text-brand"
            >
              {item}
            </Link>
          ))}
          <Link href="/?sort=price-desc#catalog" className="text-[#c2410c] transition hover:text-[#9a3412]">
            Deals
          </Link>
        </nav>

        <div className="flex-1" />

        <div className="flex items-center gap-2.5">
          <Link
            href="/#catalog"
            className="hidden items-center gap-2 rounded-[10px] border border-black/[0.06] bg-[#f0f0ef] px-3 py-2.5 text-[13.5px] text-[#8a8d96] transition hover:text-[#3a3d47] lg:flex"
            style={{ width: 210 }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            Search gadgets
          </Link>

          <span
            className="hidden h-10 w-10 items-center justify-center rounded-[10px] text-[#3a3d47] transition hover:bg-[#f0f0ef] sm:flex"
            aria-hidden
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
            </svg>
          </span>

          <Link
            href="/cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-[10px] text-[#3a3d47] transition hover:bg-[#f0f0ef]"
            aria-label="Cart"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 6h15l-1.5 9h-12z" />
              <path d="M6 6 5 3H2" />
              <circle cx="9" cy="20" r="1.4" />
              <circle cx="18" cy="20" r="1.4" />
            </svg>
            {totalItems > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-lg bg-brand px-1 text-[10px] font-bold text-white">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
