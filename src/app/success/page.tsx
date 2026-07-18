import Link from "next/link";
import { getStripeClient } from "@/lib/stripe";
import { formatPrice } from "@/lib/format";
import ClearCartOnSuccess from "@/components/ClearCartOnSuccess";

export const dynamic = "force-dynamic";

interface SuccessPageProps {
  searchParams: Promise<{ session_id?: string }>;
}

export default async function SuccessPage({ searchParams }: SuccessPageProps) {
  const { session_id } = await searchParams;

  let email: string | null = null;
  let amountCents: number | null = null;
  let currency = "usd";

  if (session_id) {
    try {
      const session = await getStripeClient().checkout.sessions.retrieve(session_id);
      email = session.customer_details?.email ?? null;
      amountCents = session.amount_total ?? null;
      currency = session.currency ?? "usd";
    } catch {
      // Bad or expired session id — still show a generic thank-you below.
    }
  }

  return (
    <div className="mx-auto max-w-xl px-6 py-24 text-center">
      <ClearCartOnSuccess />

      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </div>

      <h1 className="mt-6 text-[32px] font-extrabold tracking-tight">Thank you for your order!</h1>
      <p className="mt-3 text-[#6a6d77]">
        {email ? `A confirmation was sent to ${email}.` : "Your order is being processed."}
      </p>

      {amountCents !== null && (
        <div className="mx-auto mt-6 inline-flex items-baseline gap-2 rounded-2xl border border-black/[0.1] bg-white px-6 py-4">
          <span className="text-[14px] text-[#6a6d77]">Paid</span>
          <span className="text-[24px] font-extrabold tracking-tight">{formatPrice(amountCents, currency)}</span>
        </div>
      )}

      <div className="mt-6 flex flex-wrap justify-center gap-5 text-[13px] text-[#6a6d77]">
        <span className="flex items-center gap-2">
          <Dot /> Free 2-day shipping
        </span>
        <span className="flex items-center gap-2">
          <Dot /> 30-day returns
        </span>
      </div>

      <Link
        href="/#catalog"
        className="mt-10 inline-flex items-center justify-center rounded-xl bg-ink px-6 py-3.5 text-[15px] font-semibold text-white transition hover:bg-brand"
      >
        Continue shopping
      </Link>
    </div>
  );
}

function Dot() {
  return <span className="h-1.5 w-1.5 rounded-full bg-brand" />;
}
