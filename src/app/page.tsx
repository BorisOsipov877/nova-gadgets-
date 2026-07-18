import Link from "next/link";
import { getAllProducts, categorySummaries } from "@/lib/products";
import Hero from "@/components/Hero";
import CategoryCards, { type CategoryCard } from "@/components/CategoryCards";
import PromoBanners from "@/components/PromoBanners";
import TrustRow from "@/components/TrustRow";
import Newsletter from "@/components/Newsletter";
import ProductGrid from "@/components/ProductGrid";
import ProductCard from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export default async function Home() {
  const products = await getAllProducts();

  const heroProduct =
    products.find((p) => p.badge === "Bestseller" && p.image_url) ??
    products.find((p) => p.image_url) ??
    products[0] ??
    null;

  const categoryCards: CategoryCard[] = categorySummaries(products).map((summary) => ({
    category: summary.category,
    count: summary.count,
    image: products.find((p) => p.category === summary.category && p.image_url)?.image_url ?? "",
  }));

  const bestsellers = products.filter((p) => p.featured).slice(0, 4);

  return (
    <>
      <Hero heroProduct={heroProduct} />

      <CategoryCards categories={categoryCards} />

      {bestsellers.length > 0 && (
        <section className="mx-auto max-w-[1240px] px-5 pt-13 sm:px-7">
          <div className="mb-5 flex items-baseline justify-between">
            <h2 className="text-[24px] font-extrabold tracking-tight">Bestsellers this week</h2>
            <Link href="/#catalog" className="text-[14px] font-semibold text-brand">
              All products →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      <PromoBanners />

      <TrustRow />

      <section id="catalog" className="mx-auto max-w-[1240px] scroll-mt-24 px-5 pt-13 sm:px-7">
        <div className="mb-6">
          <h2 className="text-[24px] font-extrabold tracking-tight">All products</h2>
          <p className="mt-1 text-[15px] text-[#6a6d77]">
            Every gadget in the store — filter by category or sort to find your next upgrade.
          </p>
        </div>
        <ProductGrid products={products} />
      </section>

      <Newsletter />
    </>
  );
}
