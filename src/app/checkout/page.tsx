"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useCart } from "@/components/cart/cart-provider";
import { FieldError } from "@/components/field-error";
import { formatPrice } from "@/lib/format";
import type { FormState } from "@/lib/validation";
import { placeOrder } from "./actions";

const initial: FormState = { ok: false, message: "" };

/** Checkout form for cash on delivery. Sends cart lines to the `placeOrder` server action. */
export default function CheckoutPage() {
  const { items, subtotal } = useCart();
  const [state, action, pending] = useActionState(placeOrder, initial);
  const errors = state.fieldErrors ?? {};

  if (items.length === 0) {
    return (
      <section className="container-x py-20 text-center">
        <h1 className="text-3xl font-bold">Your cart is empty</h1>
        <Link href="/products" className="btn btn-primary mt-8">Browse products</Link>
      </section>
    );
  }

  return (
    <section className="container-x py-16">
      <h1 className="text-4xl font-extrabold">Checkout</h1>
      <p className="mt-2 text-mute">Payment: cash on delivery. We will call you to confirm the order.</p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_340px]">
        <form action={action} className="grid gap-5" noValidate>
          <input
            type="hidden"
            name="items"
            value={JSON.stringify(items.map((i) => ({ productId: i.productId, qty: i.qty, color: i.color, addons: i.addons })))}
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <label>
              Full name *
              <input name="name" required autoComplete="name" />
              <FieldError errors={errors.name} />
            </label>
            <label>
              Phone *
              <input name="phone" type="tel" required autoComplete="tel" placeholder="+880 …" />
              <FieldError errors={errors.phone} />
            </label>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <label>
              Email
              <input name="email" type="email" autoComplete="email" />
              <FieldError errors={errors.email} />
            </label>
            <label>
              City or district
              <input name="area" autoComplete="address-level2" />
            </label>
          </div>
          <label>
            Delivery address *
            <textarea name="address" required rows={3} autoComplete="street-address" />
            <FieldError errors={errors.address} />
          </label>
          <label>
            Notes
            <textarea name="notes" rows={3} placeholder="Anything we should know" />
          </label>

          {state.message && !state.ok && (
            <p role="alert" className="rounded-xl border border-pink/40 bg-pink/10 px-4 py-3 text-sm">{state.message}</p>
          )}

          <button className="btn btn-primary justify-self-start" disabled={pending}>
            {pending ? "Placing order…" : "Place order"}
          </button>
        </form>

        <aside className="h-fit rounded-2xl border border-white/10 bg-[#101827]/70 backdrop-blur-md p-6">
          <h2 className="font-semibold">Order summary</h2>
          <ul className="mt-4 grid gap-3 text-sm">
            {items.map((i) => (
              <li key={i.key} className="flex justify-between gap-4 text-mute">
                <span>
                  {i.name} × {i.qty}
                  {i.detail && <span className="block text-xs">{i.detail}</span>}
                </span>
                <span className="text-white">{formatPrice((i.price ?? 0) * i.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex justify-between border-t border-white/10 pt-4">
            <span>Total</span>
            <span className="font-bold">{formatPrice(subtotal)}</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
