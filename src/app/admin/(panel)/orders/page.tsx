import Link from "next/link";
import { desc, eq, inArray } from "drizzle-orm";
import { schema } from "@/db";
import type { OrderStatus } from "@/db/schema";
import { adminDb } from "@/lib/admin";
import { formatDate, formatPrice } from "@/lib/format";
import { statusLabels } from "@/lib/orders";
import { updateOrderStatus } from "./actions";

export default async function AdminOrdersPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const db = await adminDb();
  if (!db) return null;

  const { status } = await searchParams;
  const filter = schema.orderStatus.enumValues.includes(status as OrderStatus) ? (status as OrderStatus) : undefined;

  const orders = await db
    .select()
    .from(schema.orders)
    .where(filter ? eq(schema.orders.status, filter) : undefined)
    .orderBy(desc(schema.orders.createdAt))
    .limit(100);

  const items = orders.length
    ? await db.select().from(schema.orderItems).where(inArray(schema.orderItems.orderId, orders.map((o) => o.id)))
    : [];

  return (
    <div>
      <h1 className="text-3xl font-bold">Orders</h1>
      <div className="mt-5 flex flex-wrap gap-2 text-sm">
        <Link href="/admin/orders" className={`rounded-full border px-3 py-1 ${!filter ? "border-pink" : "border-white/10 text-mute"}`}>All</Link>
        {schema.orderStatus.enumValues.map((s) => (
          <Link
            key={s}
            href={`/admin/orders?status=${s}`}
            className={`rounded-full border px-3 py-1 ${filter === s ? "border-pink" : "border-white/10 text-mute"}`}
          >
            {statusLabels[s]}
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-4">
        {orders.length === 0 && <p className="text-mute">No orders.</p>}
        {orders.map((o) => (
          <article key={o.id} className="rounded-2xl border border-white/10 p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-mono font-semibold">{o.code}</p>
                <p className="text-sm text-mute">{formatDate(o.createdAt)} · {o.paymentMethod.toUpperCase()}</p>
              </div>
              <form action={updateOrderStatus} className="flex items-center gap-2">
                <input type="hidden" name="id" value={o.id} />
                <select name="status" defaultValue={o.status} className="w-auto py-2" aria-label={`Status for ${o.code}`}>
                  {schema.orderStatus.enumValues.map((s) => (
                    <option key={s} value={s}>{statusLabels[s]}</option>
                  ))}
                </select>
                <button className="btn btn-ghost py-2 text-sm">Update</button>
              </form>
            </div>
            <div className="mt-4 grid gap-4 text-sm md:grid-cols-2">
              <div className="text-mute">
                <p className="text-white">{o.customerName}</p>
                <p>{o.phone}{o.email ? ` · ${o.email}` : ""}</p>
                <p>{o.address}{o.area ? `, ${o.area}` : ""}</p>
                {o.notes && <p className="mt-2 italic">“{o.notes}”</p>}
              </div>
              <ul className="grid gap-1">
                {items.filter((i) => i.orderId === o.id).map((i) => (
                  <li key={i.id} className="flex justify-between text-mute">
                    <span>{i.name} × {i.qty}</span>
                    <span className="text-white">{formatPrice(i.price === null ? null : i.price * i.qty)}</span>
                  </li>
                ))}
                <li className="mt-1 flex justify-between border-t border-white/10 pt-2 font-semibold">
                  <span>Total</span><span>{formatPrice(o.total)}</span>
                </li>
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
