import { getSupabaseClient } from "@/lib/supabase";
import type { Product } from "@/lib/types";

// Coerce a raw row into a full Product, filling defaults for the richer
// columns (brand, rating, badge, …). This keeps the UI rendering even if the
// database is still on an older schema version that predates those columns —
// re-running supabase/schema.sql restores the full data.
function normalize(row: Record<string, unknown>): Product {
  const name = String(row.name ?? "");
  return {
    id: Number(row.id),
    slug: String(row.slug ?? ""),
    name,
    brand: (row.brand as string) ?? name.split(" ")[0] ?? "Nova",
    tagline: String(row.tagline ?? ""),
    description: String(row.description ?? ""),
    price_cents: Number(row.price_cents ?? 0),
    compare_at_cents: row.compare_at_cents == null ? null : Number(row.compare_at_cents),
    currency: String(row.currency ?? "usd"),
    category: String(row.category ?? "Accessories"),
    image_url: String(row.image_url ?? ""),
    badge: (row.badge as string) ?? null,
    rating: row.rating == null ? 4.6 : Number(row.rating),
    review_count: Number(row.review_count ?? 0),
    featured: Boolean(row.featured ?? false),
    stock: Number(row.stock ?? 0),
    created_at: String(row.created_at ?? ""),
  };
}

export async function getAllProducts(): Promise<Product[]> {
  const { data, error } = await getSupabaseClient()
    .from("products")
    .select("*")
    .order("id", { ascending: true });

  if (error) throw new Error(error.message);
  return (data ?? []).map(normalize);
}

export async function getProductById(id: number): Promise<Product | null> {
  const { data, error } = await getSupabaseClient()
    .from("products")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data ? normalize(data) : null;
}

export async function getProductsByIds(ids: number[]): Promise<Product[]> {
  if (ids.length === 0) return [];

  const { data, error } = await getSupabaseClient().from("products").select("*").in("id", ids);

  if (error) throw new Error(error.message);
  return (data ?? []).map(normalize);
}

// Related products: same category, excluding the current product.
export function relatedProducts(all: Product[], product: Product, limit = 4): Product[] {
  return all
    .filter((candidate) => candidate.category === product.category && candidate.id !== product.id)
    .slice(0, limit);
}

export interface CategorySummary {
  category: string;
  count: number;
}

export function categorySummaries(products: Product[]): CategorySummary[] {
  const counts = new Map<string, number>();
  for (const product of products) {
    counts.set(product.category, (counts.get(product.category) ?? 0) + 1);
  }
  return Array.from(counts, ([category, count]) => ({ category, count }));
}
