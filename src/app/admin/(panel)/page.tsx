import Link from "next/link";
import { count, desc, eq, ne, sum } from "drizzle-orm";
import { schema } from "@/db";
import { adminDb } from "@/lib/admin";
import { formatDate, formatPrice } from "@/lib/format";
import { statusLabels } from "@/lib/orders";

export default async function AdminDashboard() {
  const db = await adminDb();
  if (!db) return null;

  const [[pending], [revenue], [unread], [productCount], recent] = await Promise.all([
    db.select({ n: count() }).from(schema.orders).where(eq(schema.orders.status, "pending")),
    db.select({ total: sum(schema.orders.total) }).from(schema.orders).where(ne(schema.orders.status, "cancelled")),
    db.select({ n: count() }).from(schema.messages).where(eq(schema.messages.read, false)),
    db.select({ n: count() }).from(schema.products),
    db.select().from(schema.orders).orderBy(desc(schema.orders.createdAt)).limit(5),
  ]);

  const stats = [
    { label: "New orders", value: String(pending.n), href: "/admin/orders" },
    { label: "Order value (not cancelled)", value: formatPrice(Number(revenue.total ?? 0)), href: "/admin/orders" },
    { label: "Unread messages", value: String(unread.n), href: "/admin/messages" },
    { label: "Products", value: String(productCount.n), href: "/admin/products" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="card block p-5">
            <span className="text-sm text-mute">{s.label}</span>
            <strong className="mt-2 block text-2xl">{s.value}</strong>
          </Link>
        ))}
      </div>

      <h2 className="mt-10 text-xl font-bold">Latest orders</h2>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10">
        <table className="w-full text-left text-sm">
          <thead className="bg-white/5 text-mute">
            <tr>
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {recent.length === 0 && (
              <tr><td colSpan={5} className="px-4 py-6 text-center text-mute">No orders yet.</td></tr>
            )}
            {recent.map((o) => (
              <tr key={o.id} className="border-t border-white/10">
                <td className="px-4 py-3 font-mono">{o.code}</td>
                <td className="px-4 py-3">{o.customerName}</td>
                <td className="px-4 py-3">{formatPrice(o.total)}</td>
                <td className="px-4 py-3">{statusLabels[o.status]}</td>
                <td className="px-4 py-3 text-mute">{formatDate(o.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
