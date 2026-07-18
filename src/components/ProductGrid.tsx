"use client";

import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Product } from "@/lib/types";
import { categoryLabel } from "@/lib/categories";
import ProductCard from "@/components/ProductCard";

type SortOption = "featured" | "price-asc" | "price-desc" | "rating" | "name-asc";

const SORT_LABELS: Record<SortOption, string> = {
  featured: "Featured",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
  rating: "Top rated",
  "name-asc": "Name: A to Z",
};

const SORT_VALUES = Object.keys(SORT_LABELS) as SortOption[];

function normalizeSort(value: string | null): SortOption {
  return value && SORT_VALUES.includes(value as SortOption) ? (value as SortOption) : "featured";
}

export default function ProductGrid({ products }: { products: Product[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // The URL is the single source of truth for category/sort, so links from
  // the header, category cards, and promo banners (which just navigate to
  // /?category=X#catalog) always land on the right filter — there is no
  // separate component state that could go stale after a client navigation.
  const categories = useMemo(
    () => Array.from(new Set(products.map((product) => product.category))),
    [products]
  );

  const categoryParam = searchParams.get("category");
  const category = categoryParam && categories.includes(categoryParam) ? categoryParam : "all";
  const sort = normalizeSort(searchParams.get("sort"));

  function updateParams(next: { category?: string; sort?: string }) {
    const params = new URLSearchParams(searchParams.toString());

    if (next.category !== undefined) {
      if (next.category === "all") params.delete("category");
      else params.set("category", next.category);
    }
    if (next.sort !== undefined) {
      if (next.sort === "featured") params.delete("sort");
      else params.set("sort", next.sort);
    }

    const query = params.toString();
    router.replace(`${pathname}${query ? `?${query}` : ""}#catalog`, { scroll: false });
  }

  const visibleProducts = useMemo(() => {
    let list = category === "all" ? products : products.filter((p) => p.category === category);

    list = [...list];
    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.price_cents - b.price_cents);
        break;
      case "price-desc":
        list.sort((a, b) => b.price_cents - a.price_cents);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating || b.review_count - a.review_count);
        break;
      case "name-asc":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        list.sort((a, b) => Number(b.featured) - Number(a.featured) || a.id - b.id);
        break;
    }
    return list;
  }, [products, category, sort]);

  return (
    <div>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          <Chip active={category === "all"} onClick={() => updateParams({ category: "all" })}>
            All products
          </Chip>
          {categories.map((item) => (
            <Chip key={item} active={category === item} onClick={() => updateParams({ category: item })}>
              {categoryLabel(item)}
            </Chip>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <span className="text-[13.5px] text-[#6a6d77]">{visibleProducts.length} results</span>
          <label className="flex items-center gap-2 rounded-[10px] border border-black/[0.12] bg-white px-3 py-2 text-[13.5px] font-semibold">
            <span className="text-[#8a8d96]">Sort</span>
            <select
              value={sort}
              onChange={(event) => updateParams({ sort: event.target.value })}
              className="bg-transparent font-semibold text-ink focus:outline-none"
            >
              {SORT_VALUES.map((value) => (
                <option key={value} value={value}>
                  {SORT_LABELS[value]}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {visibleProducts.length === 0 ? (
        <p className="py-16 text-center text-[#6a6d77]">No products in this category yet.</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-[13.5px] font-semibold transition ${
        active ? "bg-ink text-white" : "border border-black/10 bg-white text-[#4a4d57] hover:border-brand/40 hover:text-brand"
      }`}
    >
      {children}
    </button>
  );
}
