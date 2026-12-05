import type { Metadata } from "next";
import Link from "next/link";
import { ClearCart } from "@/components/cart/clear-cart";
import { OrderDetails } from "@/components/order-details";
import { findOrderForCustomer } from "@/lib/orders";

export const metadata: Metadata = { title: "Your order", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function OrderPage({
  params,
  searchParams,
}: {
  params: Promise<{ code: string }>;
  searchParams: Promise<{ phone?: string; new?: string }>;
}) {
  const { code } = await params;
  const { phone = "", new: isNew } = await searchParams;
  const result = await findOrderForCustomer(code, phone);

  return (
    <section className="container-x max-w-3xl py-16">
      {isNew && <ClearCart />}
      {result ? (
        <>
          {isNew && (
            <div className="mb-8 text-center">
              <span className="kicker">Thank you</span>
              <h1 className="mt-3 text-4xl font-extrabold">Your order is placed</h1>
              <p className="mt-3 text-mute">
                Save your order code <strong className="text-white">{result.order.code}</strong>. We will call you to confirm.
              </p>
            </div>
          )}
          <OrderDetails order={result.order} items={result.items} />
        </>
      ) : (
        <div className="text-center">
          <h1 className="text-3xl font-bold">Order not found</h1>
          <p className="mt-3 text-mute">Check the order code and phone number.</p>
        </div>
      )}
      <div className="mt-10 text-center">
        <Link href="/track" className="btn btn-ghost">Track another order</Link>
      </div>
    </section>
  );
}
