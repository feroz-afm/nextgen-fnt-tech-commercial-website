import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { OrderDetails } from "@/components/order-details";
import { findOrderForCustomer } from "@/lib/orders";
import { trackSchema } from "@/lib/validation";

export const metadata: Metadata = { title: "Track your order" };
export const dynamic = "force-dynamic";

/** Order tracking: shows an order only when both the code and the phone number match. */
export default async function TrackPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string; phone?: string }>;
}) {
  const { code = "", phone = "" } = await searchParams;
  const submitted = Boolean(code || phone);
  const parsed = trackSchema.safeParse({ code, phone });
  const result = parsed.success ? await findOrderForCustomer(parsed.data.code, parsed.data.phone) : null;

  return (
    <>
      <PageHero
        kicker="Order tracking"
        title={<>Track your <span className="text-gradient">order</span></>}
        lead="Enter the order code you received and the phone number you used at checkout."
      />
      <section className="container-x max-w-3xl pb-16">
        <form action="/track" className="grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
          <label>
            Order code
            <input name="code" defaultValue={code} placeholder="NG-XXXXXX" required />
          </label>
          <label>
            Phone
            <input name="phone" type="tel" defaultValue={phone} placeholder="+880 …" required />
          </label>
          <button className="btn btn-primary">Track</button>
        </form>

        <div className="mt-10">
          {result ? (
            <OrderDetails order={result.order} items={result.items} />
          ) : (
            submitted && <p className="text-center text-mute">No order matches that code and phone number.</p>
          )}
        </div>
      </section>
    </>
  );
}
