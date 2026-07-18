# Nova Gadgets

A gadgets & electronics storefront built with Next.js (App Router) + Tailwind CSS + Supabase + Stripe Checkout.

## Stack

- Next.js 16 / React 19 / TypeScript / Tailwind CSS 4
- Supabase (`@supabase/supabase-js`) — `products` and `orders` tables
- Stripe Checkout (redirect flow) + webhook for order confirmation

## First run

1. Install dependencies and fill in `.env.local` (already populated for this project — see `.env.local.example` as a template for other environments).

2. **Apply the database schema.** I don't have your Postgres password (only the Supabase publishable/secret API keys, which aren't enough to run DDL), so this one-time step is manual:
   - Open the Supabase Dashboard → your project → **SQL Editor** → New query.
   - Paste the contents of [`supabase/schema.sql`](supabase/schema.sql) and run it.
   - This creates the `products` table (seeded with 10 placeholder products) and `orders`, enables RLS, and adds a public-read policy on `products`.

3. Run the app:

   ```bash
   npm run dev
   ```

   The shop opens at http://localhost:3000.

## Testing the Stripe webhook locally

The handler lives at `src/app/api/webhooks/stripe/route.ts` and listens for `checkout.session.completed` to record the order in the `orders` table via the service-role client.

1. Install the [Stripe CLI](https://docs.stripe.com/stripe-cli) (my system has outdated Command Line Tools, so `brew install stripe/stripe-cli/stripe` failed here — update CLT or download the CLI manually from the link above).
2. Log in: `stripe login`.
3. In a separate terminal, forward webhooks to your local server:

   ```bash
   stripe listen --forward-to localhost:3000/api/webhooks/stripe
   ```

   This prints a `whsec_...` secret — put it in `.env.local` as `STRIPE_WEBHOOK_SECRET` and restart `npm run dev`.

4. Complete a checkout on the site (Stripe test card: `4242 4242 4242 4242`, any future date and CVC). After payment, Stripe sends `checkout.session.completed` to your local webhook, and a new row appears in `orders`.

## How checkout works

- `/cart` calls the `createCheckoutSession` Server Action (`src/app/actions.ts`), which itself re-reads current prices and stock from Supabase by product `id` (prices from the client-side cart are never trusted) and creates a Stripe Checkout Session in redirect mode.
- After payment, Stripe redirects back to `/success?session_id=...`, where we look up the session with Stripe to show the amount and email, and clear the local cart.
- The order is written to the database only via the webhook (`checkout.session.completed`), not on `/success` — so confirmation stays reliable even if the customer closes the tab before the redirect completes.

## Data model

- `products` — publicly readable (anon key) via the `Public can read products` RLS policy.
- `orders` — RLS is enabled with no policies for anon/authenticated; only requests using `SUPABASE_SERVICE_ROLE_KEY` (used exclusively by the webhook) can write to it.

## Going to production

Before deploying:
- Configure the webhook in the Stripe Dashboard → Developers → Webhooks pointing at `https://<your-domain>/api/webhooks/stripe`, event `checkout.session.completed`, and update `STRIPE_WEBHOOK_SECRET`.
- Update `NEXT_PUBLIC_SITE_URL` to your real domain (used for `success_url`/`cancel_url`).
