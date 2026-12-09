import Link from "next/link";
import { and, asc, count, desc, eq, gte, ne, sql } from "drizzle-orm";
import { schema } from "@/db";
import { adminDb } from "@/lib/admin";
import { formatDate, formatPrice } from "@/lib/format";
import { statusLabels } from "@/lib/orders";
import { Bars, Donut, SalesChart } from "@/components/admin/charts";

const DAYS = 14;
const TZ = "Asia/Dhaka";

function greeting(): string {
  const hour = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hour12: false, timeZone: TZ }).format(new Date()));
  return hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
}

/** Date key (YYYY-MM-DD) in Dhaka time. */
function dayKey(d: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(d);
}

export default async function AdminDashboard() {
  const db = await adminDb();
  if (!db) return null;
  const o = schema.orders;

  const since = new Date(Date.now() - DAYS * 24 * 60 * 60 * 1000);
  const monthStart = new Date(`${dayKey(new Date()).slice(0, 8)}01T00:00:00+06:00`);

  const [daily, [pending], [monthAll], [monthDelivered], [unread], lowStock, recent] = await Promise.all([
    db
      .select({
        day: sql<string>`to_char(${o.createdAt} at time zone 'Asia/Dhaka', 'YYYY-MM-DD')`,
        total: sql<number>`coalesce(sum(${o.total}), 0)::int`,
        n: count(),
      })
      .from(o)
      .where(and(ne(o.status, "cancelled"), gte(o.createdAt, since)))
      .groupBy(sql`1`),
    db.select({ n: count() }).from(o).where(eq(o.status, "pending")),
    db.select({ n: count() }).from(o).where(and(ne(o.status, "cancelled"), gte(o.createdAt, monthStart))),
    db.select({ n: count() }).from(o).where(and(eq(o.status, "delivered"), gte(o.createdAt, monthStart))),
    db.select({ n: count() }).from(schema.messages).where(eq(schema.messages.read, false)),
    db
      .select()
      .from(schema.products)
      .where(and(eq(schema.products.active, true), eq(schema.products.comingSoon, false), sql`${schema.products.price} is not null`))
      .orderBy(asc(schema.products.stock))
      .limit(5),
    db.select().from(o).orderBy(desc(o.createdAt)).limit(6),
  ]);

  // One point per day, including days with no orders.
  const byDay = new Map(daily.map((d) => [d.day, d]));
  const days = Array.from({ length: DAYS }, (_, i) => {
    const d = new Date(Date.now() - (DAYS - 1 - i) * 24 * 60 * 60 * 1000);
    const key = dayKey(d);
    const row = byDay.get(key);
    return {
      key,
      label: d.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: TZ }),
      total: Number(row?.total ?? 0),
      n: Number(row?.n ?? 0),
    };
  });
  const today = days[DAYS - 1];
  const yesterday = days[DAYS - 2];
  const periodTotal = days.reduce((s, d) => s + d.total, 0);
  const periodOrders = days.reduce((s, d) => s + d.n, 0);
  const delta = (a: number, b: number) =>
    b === 0 ? (a > 0 ? "New today" : "No change") : `${a >= b ? "+" : ""}${Math.round(((a - b) / b) * 100)}% vs yesterday`;

  const kpis = [
    { label: "Sales today", value: formatPrice(today.total), note: delta(today.total, yesterday.total) },
    { label: `Sales, last ${DAYS} days`, value: formatPrice(periodTotal), note: `${periodOrders} orders` },
    { label: "Waiting to confirm", value: String(pending.n), note: "Open the board", href: "/admin/orders" },
  ];

  return (
    <div className="grid gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">{greeting()}, Admin</h1>
          <p className="mt-1 text-sm text-mute">
            {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: TZ })} · Dashboard
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/orders" className="btn btn-ghost px-4 py-2 text-sm">Orders board</Link>
          <Link href="/admin/products" className="btn btn-primary px-4 py-2 text-sm">+ Product</Link>
        </div>
      </header>

      <div className="grid gap-6 xl:grid-cols-[1fr_300px]">
        <div className="glass p-6">
          <div className="grid gap-4 sm:grid-cols-3">
            {kpis.map((k) => {
              const body = (
                <>
                  <span className="text-xs text-mute">{k.label}</span>
                  <strong className="mt-1 block text-2xl">{k.value}</strong>
                  <span className="mt-1 inline-block rounded-full bg-emerald-400/15 px-2 py-0.5 text-[11px] text-emerald-300">{k.note}</span>
                </>
              );
              return k.href ? (
                <Link key={k.label} href={k.href} className="rounded-xl p-2 transition hover:bg-white/5">{body}</Link>
              ) : (
                <div key={k.label} className="p-2">{body}</div>
              );
            })}
          </div>
          <div className="mt-6 border-t border-white/10 pt-6">
            <SalesChart
              labels={days.map((d) => d.label)}
              series={[
                { key: "revenue", label: "Revenue", values: days.map((d) => d.total), unit: "taka" },
                { key: "orders", label: "Orders", values: days.map((d) => d.n), unit: "orders" },
              ]}
            />
          </div>
        </div>

        <div className="grid gap-6">
          <div className="glass p-6">
            <p className="text-sm font-semibold">This month</p>
            <p className="text-xs text-mute">Orders delivered</p>
            <div className="mt-4 flex items-center gap-5">
              <Donut value={monthAll.n ? monthDelivered.n / monthAll.n : 0} label="delivered" />
              <dl className="grid gap-2 text-sm">
                <div><dt className="text-xs text-mute">Orders</dt><dd className="font-semibold">{monthAll.n}</dd></div>
                <div><dt className="text-xs text-mute">Delivered</dt><dd className="font-semibold">{monthDelivered.n}</dd></div>
              </dl>
            </div>
          </div>
          <div className="glass p-6">
            <div className="flex items-baseline justify-between">
              <p className="text-sm font-semibold">Orders per day</p>
              <span className="text-xs text-mute">{DAYS} days</span>
            </div>
            <strong className="mt-2 block text-3xl">{periodOrders}</strong>
            <div className="mt-3">
              <Bars values={days.map((d) => d.n)} />
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <div className="glass overflow-hidden">
          <div className="flex items-center justify-between px-6 pt-5">
            <p className="text-sm font-semibold">Latest orders</p>
            <Link href="/admin/orders" className="text-xs text-pink">Open board →</Link>
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs text-mute">
                <tr>
                  <th className="px-6 py-2 font-normal">Order</th>
                  <th className="px-3 py-2 font-normal">Customer</th>
                  <th className="px-3 py-2 font-normal">Total</th>
                  <th className="px-3 py-2 font-normal">Status</th>
                  <th className="px-6 py-2 font-normal">Date</th>
                </tr>
              </thead>
              <tbody>
                {recent.length === 0 && (
                  <tr><td colSpan={5} className="px-6 py-6 text-center text-mute">No orders yet.</td></tr>
                )}
                {recent.map((r) => (
                  <tr key={r.id} className="border-t border-white/5">
                    <td className="px-6 py-3 font-mono text-xs">{r.code}</td>
                    <td className="px-3 py-3">{r.customerName}</td>
                    <td className="px-3 py-3">{formatPrice(r.total)}</td>
                    <td className="px-3 py-3">
                      <span className="rounded-full border border-white/10 px-2 py-0.5 text-xs">{statusLabels[r.status]}</span>
                    </td>
                    <td className="px-6 py-3 text-mute">{formatDate(r.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass p-6">
          <div className="flex items-baseline justify-between">
            <p className="text-sm font-semibold">Stock watch</p>
            <Link href="/admin/messages" className="text-xs text-pink">{unread.n} unread messages</Link>
          </div>
          <ul className="mt-4 grid gap-3 text-sm">
            {lowStock.map((p) => (
              <li key={p.id}>
                <div className="flex justify-between">
                  <span className="truncate pr-2">{p.name}</span>
                  <span className={p.stock <= 5 ? "text-org" : "text-mute"}>{p.stock} left</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full ${p.stock <= 5 ? "bg-org" : "bg-gradient-to-r from-[#2a5bff] to-[#5ff0e0]"}`}
                    style={{ width: `${Math.min(100, p.stock * 5)}%` }}
                  />
                </div>
              </li>
            ))}
            {lowStock.length === 0 && <li className="text-mute">No priced products yet.</li>}
          </ul>
        </div>
      </div>
    </div>
  );
}
