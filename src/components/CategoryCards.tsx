import Image from "next/image";
import Link from "next/link";
import { categoryLabel } from "@/lib/categories";
import ProductImagePlaceholder from "@/components/ProductImagePlaceholder";

export interface CategoryCard {
  category: string;
  count: number;
  image: string;
}

export default function CategoryCards({ categories }: { categories: CategoryCard[] }) {
  return (
    <section className="mx-auto max-w-[1240px] px-5 pt-13 sm:px-7">
      <div className="mb-5 flex items-baseline justify-between">
        <h2 className="text-[24px] font-extrabold tracking-tight">Shop by category</h2>
        <Link href="/#catalog" className="text-[14px] font-semibold text-brand">
          View all →
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {categories.map((item) => (
          <Link
            key={item.category}
            href={`/?category=${encodeURIComponent(item.category)}#catalog`}
            className="group overflow-hidden rounded-2xl border border-black/[0.07] bg-white transition hover:border-brand/40"
          >
            <div className="relative aspect-[5/4] overflow-hidden bg-[#f4f5f4]">
              {item.image ? (
                <Image
                  src={item.image}
                  alt={categoryLabel(item.category)}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.04]"
                />
              ) : (
                <ProductImagePlaceholder category={item.category} />
              )}
            </div>
            <div className="flex items-center justify-between px-4 py-3.5">
              <div>
                <div className="text-[16px] font-bold tracking-tight">{categoryLabel(item.category)}</div>
                <div className="mt-0.5 text-[12.5px] text-[#8a8d96]">
                  {item.count} {item.count === 1 ? "product" : "products"}
                </div>
              </div>
              <span className="text-[#c0c3cb] transition group-hover:text-brand">→</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
