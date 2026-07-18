import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProductById, getAllProducts, relatedProducts } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import { categoryLabel } from "@/lib/categories";
import type { Product } from "@/lib/types";
import Stars from "@/components/Stars";
import BuyBox from "@/components/BuyBox";
import ProductCard from "@/components/ProductCard";
import ProductImagePlaceholder from "@/components/ProductImagePlaceholder";

export const dynamic = "force-dynamic";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductById(Number(id));
  if (!product) return { title: "Product not found — Nova Gadgets" };
  return { title: `${product.name} — Nova Gadgets`, description: product.tagline };
}

function highlightsFrom(description: string): string[] {
  return description
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 4);
}

function specsFor(product: Product): { label: string; value: string }[] {
  return [
    { label: "Brand", value: product.brand },
    { label: "Category", value: categoryLabel(product.category) },
    { label: "Rating", value: `${product.rating.toFixed(1)} / 5 (${product.review_count.toLocaleString("en-US")} reviews)` },
    { label: "Availability", value: product.stock > 0 ? "In stock" : "Out of stock" },
    { label: "Shipping", value: "Free 2-day shipping in the USA" },
    { label: "Returns", value: "30 days, free" },
    { label: "Warranty", value: "2-year Nova protection" },
  ];
}

const SAMPLE_REVIEWS = [
  {
    initials: "JM",
    name: "James M.",
    date: "2 weeks ago",
    rating: 5,
    title: "Exactly what I wanted",
    body: "Setup took two minutes and it has worked flawlessly since. Shipping was genuinely 2 days. Would buy from Nova again.",
  },
  {
    initials: "AR",
    name: "Ana R.",
    date: "1 month ago",
    rating: 5,
    title: "Great value for the price",
    body: "I compared a few options and this was the best balance of quality and cost. Feels premium and the returns policy gave me peace of mind.",
  },
  {
    initials: "TK",
    name: "Tyler K.",
    date: "1 month ago",
    rating: 4,
    title: "Very good, minor learning curve",
    body: "Does everything advertised. Took me a day to get used to the controls, but no regrets — keeping it.",
  },
];

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId)) notFound();

  const [product, all] = await Promise.all([getProductById(numericId), getAllProducts()]);
  if (!product) notFound();

  const onSale = product.compare_at_cents != null && product.compare_at_cents > product.price_cents;
  const savings = onSale ? product.compare_at_cents! - product.price_cents : 0;
  const highlights = highlightsFrom(product.description);
  const specs = specsFor(product);
  const related = relatedProducts(all, product);

  return (
    <div className="mx-auto max-w-[1240px] px-5 py-8 sm:px-7">
      {/* Breadcrumbs */}
      <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#9a9da6]">
        <Link href="/" className="transition hover:text-brand">
          Home
        </Link>
        <span>/</span>
        <Link href={`/?category=${encodeURIComponent(product.category)}#catalog`} className="transition hover:text-brand">
          {categoryLabel(product.category)}
        </Link>
        <span>/</span>
        <span className="font-semibold text-ink">{product.name}</span>
      </div>

      {/* Main */}
      <div className="mt-6 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
        <div className="relative aspect-square self-start overflow-hidden rounded-3xl border border-black/[0.08] bg-[#f4f5f4] lg:sticky lg:top-24">
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              priority
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          ) : (
            <ProductImagePlaceholder category={product.category} />
          )}
          {product.badge && (
            <span
              className={`absolute left-4 top-4 rounded-lg px-3 py-1.5 text-[11px] font-bold text-white ${
                product.badge.startsWith("-") ? "bg-accent-purple" : "bg-brand"
              }`}
            >
              {product.badge}
            </span>
          )}
        </div>

        <div>
          <div className="text-[13px] font-semibold uppercase tracking-wider text-[#9a9da6]">
            {product.brand} · {categoryLabel(product.category)}
          </div>
          <h1 className="mt-2 text-[32px] font-extrabold leading-[1.08] tracking-tight sm:text-[34px]">
            {product.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <Stars rating={product.rating} size={15} />
            <span className="text-[13.5px] font-semibold text-[#4a4d57]">{product.rating.toFixed(1)}</span>
            <span className="text-[13.5px] text-[#6a6d77]">
              {product.review_count.toLocaleString("en-US")} reviews
            </span>
            <span className="text-[#d0d3db]">|</span>
            <span className="text-[13.5px] font-semibold text-[#16a34a]">
              {product.stock > 0 ? "In stock" : "Out of stock"}
            </span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-[34px] font-extrabold tracking-tight">
              {formatPrice(product.price_cents, product.currency)}
            </span>
            {onSale && (
              <>
                <span className="text-[18px] text-[#9a9da6] line-through">
                  {formatPrice(product.compare_at_cents!, product.currency)}
                </span>
                <span className="rounded-md bg-[#f3edfd] px-2 py-1 text-[13px] font-bold text-accent-purple">
                  Save {formatPrice(savings, product.currency)}
                </span>
              </>
            )}
          </div>
          <div className="mb-6 mt-1 text-[13px] text-[#8a8d96]">Price in USD. Sales tax calculated at checkout.</div>

          <BuyBox product={product} />

          {product.stock > 0 && product.stock <= 10 && (
            <p className="mt-4 text-[13.5px] font-medium text-amber-600">Only {product.stock} left in stock.</p>
          )}

          {/* Assurances */}
          <div className="mt-6 overflow-hidden rounded-2xl border border-black/[0.1]">
            {[
              {
                title: "Free 2-day shipping",
                body: "Order by 4pm ET — arrives in 2 business days to most US addresses.",
              },
              { title: "30-day easy returns", body: "Free returns on unopened items. Prepaid label included." },
              { title: "2-year Nova protection", body: "Manufacturer warranty plus optional accident coverage." },
            ].map((row, i) => (
              <div
                key={row.title}
                className={`flex items-start gap-3 p-4 ${i < 2 ? "border-b border-black/[0.07]" : ""}`}
              >
                <span className="mt-0.5 flex-none text-brand">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <div>
                  <div className="text-[13.5px] font-bold">{row.title}</div>
                  <div className="mt-0.5 text-[12.5px] leading-snug text-[#7a7d87]">{row.body}</div>
                </div>
              </div>
            ))}
          </div>

          {highlights.length > 0 && (
            <div className="mt-6">
              <div className="mb-3 text-[14px] font-extrabold">Highlights</div>
              <div className="flex flex-col gap-2.5">
                {highlights.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-[14px] leading-snug text-[#3a3d47]">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#2563eb"
                      strokeWidth="2.2"
                      className="mt-0.5 flex-none"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Overview + specs */}
      <section className="mt-14 grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="mb-4 text-[22px] font-extrabold tracking-tight">Overview</h2>
          <p className="text-[15px] leading-relaxed text-[#4a4d57]">{product.description}</p>
        </div>
        <div>
          <h2 className="mb-4 text-[22px] font-extrabold tracking-tight">Specifications</h2>
          <div className="overflow-hidden rounded-2xl border border-black/[0.1]">
            {specs.map((spec, i) => (
              <div
                key={spec.label}
                className={`grid grid-cols-[130px_1fr] gap-4 p-3.5 text-[13.5px] ${
                  i < specs.length - 1 ? "border-b border-black/[0.07]" : ""
                }`}
              >
                <span className="font-semibold text-[#8a8d96]">{spec.label}</span>
                <span className="font-medium text-ink">{spec.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="mt-14">
        <h2 className="mb-6 text-[22px] font-extrabold tracking-tight">Ratings &amp; reviews</h2>
        <div className="grid gap-11 md:grid-cols-[280px_1fr] md:items-start">
          <div className="rounded-2xl border border-black/[0.1] p-6 text-center">
            <div className="text-[52px] font-extrabold leading-none tracking-tight">
              {product.rating.toFixed(1)}
            </div>
            <div className="mt-2 flex justify-center">
              <Stars rating={product.rating} size={16} />
            </div>
            <div className="mt-2 text-[13px] text-[#8a8d96]">
              Based on {product.review_count.toLocaleString("en-US")} reviews
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {SAMPLE_REVIEWS.map((review) => (
              <div key={review.name} className="rounded-2xl border border-black/[0.1] p-5">
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eef2fb] text-[13px] font-bold text-brand">
                      {review.initials}
                    </span>
                    <div>
                      <div className="text-[13.5px] font-bold">{review.name}</div>
                      <div className="text-[11.5px] font-semibold text-[#16a34a]">✓ Verified purchase</div>
                    </div>
                  </div>
                  <span className="text-[12px] text-[#b0b3bb]">{review.date}</span>
                </div>
                <div className="mb-1.5">
                  <Stars rating={review.rating} size={12} />
                </div>
                <div className="text-[14px] font-bold">{review.title}</div>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[#5a5d67]">{review.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-5 text-[22px] font-extrabold tracking-tight">You may also like</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
