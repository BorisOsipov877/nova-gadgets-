import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let publicClient: SupabaseClient | null = null;
let adminClient: SupabaseClient | null = null;

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

// Public client: respects Row Level Security. Safe for reading the catalog
// from Server Components and Server Actions.
//
// Lazy singleton: reading env vars and constructing the client happens on
// first real use, not at module import. Next.js imports every route module
// during the build's page-data-collection step, so throwing at the top
// level would fail the build itself whenever env vars aren't set yet,
// instead of failing the request at runtime.
export function getSupabaseClient(): SupabaseClient {
  if (publicClient) return publicClient;

  publicClient = createClient(
    requireEnv("NEXT_PUBLIC_SUPABASE_URL"),
    requireEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
    { auth: { persistSession: false } }
  );
  return publicClient;
}

// Admin client: uses the service-role key and bypasses Row Level Security.
// Only the Stripe webhook route uses this, to write confirmed orders.
// Never import this into client-facing code.
export function getSupabaseAdminClient(): SupabaseClient {
  if (adminClient) return adminClient;

  adminClient = createClient(
    requireEnv("NEXT_PUBLIC_SUPABASE_URL"),
    requireEnv("SUPABASE_SERVICE_ROLE_KEY"),
    { auth: { persistSession: false } }
  );
  return adminClient;
}
