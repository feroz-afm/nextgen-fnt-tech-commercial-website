"use client";

import Link from "next/link";
import { useCart } from "@/components/cart/cart-provider";
import { formatPrice } from "@/lib/format";

/** Cart page: lines come from the browser cart; prices are rechecked on the server at checkout. */
export default function CartPage() {
  const { items, subtotal, setQty, remove } = useCart();

  return (
    <section className="container-x py-16">
      <h1 className="text-4xl font-extrabold">Your cart</h1>

      {items.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-white/10 p-10 text-center text-mute">
          Your cart is empty.
          <div className="mt-6">
            <Link href="/products" className="btn btn-primary">Browse products</Link>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_340px]">
          <ul className="grid gap-4">
            {items.map((i) => (
              <li key={i.key} className="flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 p-5">
                <div className="min-w-0 flex-1">
                  <Link href={`/products/${i.slug}`} className="font-semibold hover:text-pink">{i.name}</Link>
                  {i.detail && <p className="text-sm text-white/80">{i.detail}</p>}
                  <p className="text-sm text-mute">{formatPrice(i.price)} each</p>
                </div>
                <input
                  type="number"
                  min={1}
                  max={99}
                  value={i.qty}
                  onChange={(e) => setQty(i.key, Number(e.target.value) || 1)}
                  className="w-20"
                  aria-label={`Quantity for ${i.name}`}
                />
                <span className="w-28 text-right font-semibold">{formatPrice((i.price ?? 0) * i.qty)}</span>
                <button type="button" onClick={() => remove(i.key)} className="text-sm text-mute hover:text-pink">
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <aside className="h-fit rounded-2xl border border-white/10 bg-[#101827]/70 backdrop-blur-md p-6">
            <div className="flex justify-between text-mute">
              <span>Subtotal</span>
              <span className="font-semibold text-white">{formatPrice(subtotal)}</span>
            </div>
            <p className="mt-2 text-sm text-mute">Delivery charge is confirmed when we call you.</p>
            <Link href="/checkout" className="btn btn-primary mt-6 w-full">Checkout</Link>
            <Link href="/configure" className="btn btn-ghost mt-3 w-full">Configure a robot in 3D</Link>
            <Link href="/products" className="mt-3 block text-center text-sm text-mute hover:text-white">
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
}
