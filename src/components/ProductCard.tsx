import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { categoryLabel } from "@/lib/categories";
import Stars from "@/components/Stars";
import WishlistHeart from "@/components/WishlistHeart";
import AddToCartButton from "@/components/AddToCartButton";
import ProductImagePlaceholder from "@/components/ProductImagePlaceholder";

function compactCount(n: number): string {
  return new Intl.NumberFormat("en-US", { notation: "compact" }).format(n);
}

export default function ProductCard({ product }: { product: Product }) {
  const onSale = product.compare_at_cents != null && product.compare_at_cents > product.price_cents;

  return (
    <div className="group flex flex-col rounded-2xl border border-black/[0.07] bg-white p-3 transition hover:border-brand/40 hover:shadow-[0_10px_40px_-18px_rgba(18,19,26,0.25)]">
      <div className="relative">
        <Link
          href={`/product/${product.id}`}
          className="relative block aspect-square overflow-hidden rounded-xl bg-[#f4f5f4]"
        >
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className="object-cover transition duration-500 group-hover:scale-[1.04]"
            />
          ) : (
            <ProductImagePlaceholder category={product.category} />
          )}
        </Link>

        {product.badge && (
          <span
            className={`absolute left-3 top-3 rounded-lg px-2.5 py-1 text-[11px] font-bold text-white ${
              product.badge.startsWith("-") ? "bg-accent-purple" : "bg-brand"
            }`}
          >
            {product.badge}
          </span>
        )}

        <div className="absolute right-3 top-3">
          <WishlistHeart label={product.name} />
        </div>
      </div>

      <div className="flex flex-1 flex-col px-1.5 pb-1 pt-3.5">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-[#9a9da6]">
          {categoryLabel(product.category)}
        </span>

        <Link
          href={`/product/${product.id}`}
          className="mt-1 line-clamp-2 text-[15px] font-bold leading-snug text-ink transition hover:text-brand"
        >
          {product.name}
        </Link>

        <div className="mt-2 flex items-center gap-1.5">
          <Stars rating={product.rating} />
          <span className="text-[12.5px] font-semibold text-[#4a4d57]">{product.rating.toFixed(1)}</span>
          <span className="text-[12.5px] text-[#9a9da6]">· {compactCount(product.review_count)}</span>
        </div>

        <div className="mt-auto flex items-end justify-between pt-3.5">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-[19px] font-extrabold tracking-tight">
                {formatPrice(product.price_cents, product.currency)}
              </span>
              {onSale && (
                <span className="text-[13px] text-[#9a9da6] line-through">
                  {formatPrice(product.compare_at_cents!, product.currency)}
                </span>
              )}
            </div>
            <div className="mt-0.5 text-[12px] font-medium text-[#16a34a]">Free shipping</div>
          </div>

          <AddToCartButton product={product} variant="icon" />
        </div>
      </div>
    </div>
  );
}
