const CATEGORY_STYLES: Record<string, { from: string; to: string; icon: React.ReactNode }> = {
  Audio: {
    from: "#eef2fb",
    to: "#dfe6f7",
    icon: (
      <path d="M4 13v-1a8 8 0 0 1 16 0v1M4 13v5a2 2 0 0 0 2 2h1a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H4Zm16 0v5a2 2 0 0 1-2 2h-1a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1h3Z" />
    ),
  },
  Wearables: {
    from: "#f3edfd",
    to: "#e6d9f7",
    icon: (
      <>
        <rect x="7" y="7" width="10" height="10" rx="2.5" />
        <path d="M9 7 9.7 3h4.6L15 7M9 17l.7 4h4.6l.7-4" />
      </>
    ),
  },
  Accessories: {
    from: "#eef6f0",
    to: "#dceee1",
    icon: <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />,
  },
  Peripherals: {
    from: "#fdf3ea",
    to: "#f8e3cc",
    icon: (
      <>
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8" />
      </>
    ),
  },
};

const DEFAULT_STYLE = { from: "#f0f0ef", to: "#e2e2e0", icon: <circle cx="12" cy="12" r="8" /> };

export default function ProductImagePlaceholder({
  category,
  className = "",
}: {
  category: string;
  className?: string;
}) {
  const style = CATEGORY_STYLES[category] ?? DEFAULT_STYLE;

  return (
    <div
      className={`flex h-full w-full items-center justify-center ${className}`}
      style={{ background: `linear-gradient(135deg, ${style.from}, ${style.to})` }}
    >
      <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#9a9da6" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        {style.icon}
      </svg>
    </div>
  );
}
