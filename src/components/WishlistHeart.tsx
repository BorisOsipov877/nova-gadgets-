"use client";

import { useState } from "react";

// A local-only wishlist toggle (no backend) — decorative delight on cards.
export default function WishlistHeart({ label }: { label: string }) {
  const [saved, setSaved] = useState(false);

  return (
    <button
      type="button"
      onClick={(event) => {
        event.preventDefault();
        setSaved((value) => !value);
      }}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${label} from wishlist` : `Save ${label} to wishlist`}
      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-[#3a3d47] shadow-sm backdrop-blur transition hover:scale-105"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill={saved ? "#e11d48" : "none"}
        stroke={saved ? "#e11d48" : "currentColor"}
        strokeWidth="1.8"
      >
        <path d="M12 21s-7.5-4.6-10-9.3C.6 8.9 2 5.5 5.2 5.5c2 0 3.3 1.2 4.8 3 1.5-1.8 2.8-3 4.8-3 3.2 0 4.6 3.4 3.2 6.2C19.5 16.4 12 21 12 21z" />
      </svg>
    </button>
  );
}
