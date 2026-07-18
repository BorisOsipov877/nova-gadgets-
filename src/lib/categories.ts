// `category` values are stable identifiers stored in the database and used
// for filtering; this maps them to the label shown in the UI.
export const CATEGORY_LABELS: Record<string, string> = {
  Audio: "Audio",
  Wearables: "Wearables",
  Accessories: "Accessories",
  Peripherals: "Peripherals",
};

export function categoryLabel(category: string): string {
  return CATEGORY_LABELS[category] ?? category;
}
