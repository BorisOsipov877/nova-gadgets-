import type { ReactNode } from "react";

const ITEMS: { icon: ReactNode; title: string; body: string }[] = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="1" y="6" width="14" height="11" rx="1.5" />
        <path d="M15 9h4l3 3v5h-7z" />
        <circle cx="6" cy="18" r="1.6" />
        <circle cx="18" cy="18" r="1.6" />
      </svg>
    ),
    title: "Free 2-day shipping",
    body: "On orders over $50, anywhere in the USA.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 12a9 9 0 1 0 3-6.7" />
        <path d="M3 4v5h5" />
      </svg>
    ),
    title: "30-day easy returns",
    body: "Changed your mind? Send it back, free.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none">
        <path d="m12 3 2.6 5.3 5.9.8-4.3 4.1 1 5.8L12 16.9 6.8 19l1-5.8L3.5 9.1l5.9-.8z" />
      </svg>
    ),
    title: "Real reviews",
    body: "Verified ratings from real Nova shoppers.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v10M9.5 9.2c0-1.2 1.1-1.9 2.5-1.9s2.5.8 2.5 2-1 1.7-2.5 1.7-2.5.6-2.5 1.8 1.1 2 2.5 2 2.5-.7 2.5-1.9" />
      </svg>
    ),
    title: "Clear USD pricing",
    body: "No surprises — tax shown before you pay.",
  },
];

export default function TrustRow() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 pt-13 sm:px-7">
      <div className="grid grid-cols-1 gap-5 border-y border-black/[0.08] py-8 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map((item) => (
          <div key={item.title} className="flex items-start gap-3.5 px-1 sm:px-3">
            <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-[#eef2fb] text-brand">
              {item.icon}
            </div>
            <div>
              <div className="text-[15px] font-bold tracking-tight">{item.title}</div>
              <div className="mt-0.5 text-[13px] leading-snug text-[#7a7d87]">{item.body}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
