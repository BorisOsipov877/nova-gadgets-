import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import ProductImagePlaceholder from "@/components/ProductImagePlaceholder";

export default function Hero({ heroProduct }: { heroProduct: Product | null }) {
  return (
    <section className="mx-auto max-w-[1240px] px-5 pt-8 sm:px-7 sm:pt-12">
      <div className="grid items-center gap-8 overflow-hidden rounded-3xl border border-black/[0.06] bg-gradient-to-br from-[#f4f6fb] to-[#eef1f7] p-8 sm:p-13 lg:grid-cols-[1.05fr_1fr]">
        <div>
          {heroProduct && (
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white px-3 py-1.5 text-[12.5px] font-semibold text-brand">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              Popular now — {heroProduct.name}
            </div>
          )}
          <h1 className="text-[clamp(34px,4.4vw,58px)] font-extrabold leading-[1.02] tracking-tight">
            Gadgets that keep up with you.
          </h1>
          <p className="mt-4 max-w-[440px] text-[17px] leading-relaxed text-[#4a4d57]">
            Audio, wearables, accessories, and peripherals — curated, honestly priced, and at your door in two days.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/#catalog"
              className="rounded-xl bg-ink px-6 py-3.5 text-[15px] font-semibold text-white transition hover:bg-brand"
            >
              Shop all gadgets
            </Link>
            <Link
              href="/?sort=price-desc#catalog"
              className="rounded-xl border border-black/[0.12] bg-white px-6 py-3.5 text-[15px] font-semibold text-ink transition hover:border-brand/40 hover:text-brand"
            >
              Explore deals
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap gap-6 text-[13px] text-[#6a6d77]">
            <span className="flex items-center gap-2">
              <Check /> Free 2-day shipping
            </span>
            <span className="flex items-center gap-2">
              <Check /> 30-day returns
            </span>
          </div>
        </div>

        <div className="relative aspect-square overflow-hidden rounded-2xl border border-black/[0.08] bg-white">
          {heroProduct && heroProduct.image_url ? (
            <Link href={`/product/${heroProduct.id}`}>
              <Image
                src={heroProduct.image_url}
                alt={heroProduct.name}
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </Link>
          ) : (
            <ProductImagePlaceholder category={heroProduct?.category ?? ""} />
          )}
        </div>
      </div>
    </section>
  );
}

function Check() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.4">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
