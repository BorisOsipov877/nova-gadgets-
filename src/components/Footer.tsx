import Link from "next/link";

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "Audio", href: "/?category=Audio#catalog" },
      { label: "Wearables", href: "/?category=Wearables#catalog" },
      { label: "Accessories", href: "/?category=Accessories#catalog" },
      { label: "Computers", href: "/?category=Computers#catalog" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Track order", href: "/cart" },
      { label: "Returns", href: "/#catalog" },
      { label: "Warranty", href: "/#catalog" },
      { label: "Contact us", href: "/#catalog" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/#catalog" },
      { label: "Careers", href: "/#catalog" },
      { label: "Sustainability", href: "/#catalog" },
      { label: "Press", href: "/#catalog" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-11 border-t border-black/[0.08] bg-canvas">
      <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-8 px-5 pb-10 pt-12 sm:px-7 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <div className="mb-3 flex items-center gap-2 text-[20px] font-extrabold tracking-tight">
            <span className="inline-block h-3 w-3 rounded-full bg-brand" />
            Nova
          </div>
          <p className="max-w-[280px] text-[13.5px] leading-relaxed text-[#7a7d87]">
            Curated consumer tech, honestly priced. Shipped fast across the USA.
          </p>
        </div>

        {COLUMNS.map((column) => (
          <div key={column.title}>
            <div className="mb-3 text-[13px] font-bold uppercase tracking-wide">{column.title}</div>
            <div className="flex flex-col gap-2.5 text-[13.5px] text-[#7a7d87]">
              {column.links.map((link) => (
                <Link key={link.label} href={link.href} className="transition hover:text-brand">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-3 border-t border-black/[0.06] px-5 pb-10 pt-5 text-[12.5px] text-[#9a9da6] sm:px-7">
        <span>© {new Date().getFullYear()} Nova Gadgets, Inc. All prices in USD.</span>
        <span className="flex gap-4">
          <span>Privacy</span>
          <span>Terms</span>
          <span>Accessibility</span>
        </span>
      </div>
    </footer>
  );
}
