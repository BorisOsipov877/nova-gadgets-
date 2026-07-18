import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripeClient } from "@/lib/stripe";
import { getSupabaseAdminClient } from "@/lib/supabase";
import type { OrderItem } from "@/lib/types";

// Postgres unique_violation: Stripe retries undelivered webhooks, and this
// event may already have been recorded from a prior delivery attempt.
const UNIQUE_VIOLATION = "23505";

export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!webhookSecret) {
    return NextResponse.json({ error: "STRIPE_WEBHOOK_SECRET is not configured." }, { status: 500 });
  }
  if (!signature) {
    return NextResponse.json({ error: "Missing stripe-signature header." }, { status: 400 });
  }

  const payload = await request.text();
  const stripe = getStripeClient();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(payload, signature, webhookSecret);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid webhook signature.";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    const lineItems = await stripe.checkout.sessions.listLineItems(session.id);
    const items: OrderItem[] = lineItems.data.map((lineItem) => ({
      name: lineItem.description ?? "Item",
      price_cents: lineItem.price?.unit_amount ?? 0,
      quantity: lineItem.quantity ?? 1,
    }));

    const { error } = await getSupabaseAdminClient().from("orders").insert({
      stripe_session_id: session.id,
      customer_email: session.customer_details?.email ?? null,
      items,
      subtotal_cents: session.amount_total ?? 0,
      currency: session.currency ?? "usd",
      status: "paid",
    });

    if (error && error.code !== UNIQUE_VIOLATION) {
      console.error("Failed to store order:", error.message);
      return NextResponse.json({ error: "Failed to store order." }, { status: 500 });
    }
  }

  return NextResponse.json({ received: true });
}
