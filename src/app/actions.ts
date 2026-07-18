"use server";

import { redirect } from "next/navigation";
import { getStripeClient } from "@/lib/stripe";
import { getProductsByIds } from "@/lib/products";

export interface CheckoutCartItem {
  id: number;
  quantity: number;
}

// Prices and stock are re-read from Supabase here rather than trusted from
// the client, so a tampered cart in localStorage can't change what gets
// charged.
export async function createCheckoutSession(cartItems: CheckoutCartItem[]): Promise<void> {
  if (cartItems.length === 0) {
    throw new Error("Your cart is empty.");
  }

  const products = await getProductsByIds(cartItems.map((item) => item.id));

  const lineItems = cartItems.map((cartItem) => {
    const product = products.find((candidate) => candidate.id === cartItem.id);
    if (!product) {
      throw new Error(`Product ${cartItem.id} was not found.`);
    }

    const quantity = Math.max(1, Math.min(cartItem.quantity, product.stock));

    return {
      quantity,
      price_data: {
        currency: product.currency,
        unit_amount: product.price_cents,
        product_data: {
          name: product.name,
          images: [product.image_url],
        },
      },
    };
  });

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  const session = await getStripeClient().checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    line_items: lineItems,
    success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/cart`,
  });

  if (!session.url) {
    throw new Error("Stripe did not return a checkout URL.");
  }

  redirect(session.url);
}
