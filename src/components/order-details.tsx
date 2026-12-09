import type { Order, OrderItem } from "@/db/schema";
import { formatDate, formatPrice } from "@/lib/format";
import { statusLabels, statusSteps } from "@/lib/orders";

export function OrderDetails({ order, items }: { order: Order; items: OrderItem[] }) {
  const current = statusSteps.indexOf(order.status);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#11122e]/70 backdrop-blur-md p-6 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-2xl font-bold">Order {order.code}</h2>
        <span className="text-sm text-mute">Placed {formatDate(order.createdAt)}</span>
      </div>

      {order.status === "cancelled" ? (
        <p className="mt-6 rounded-xl border border-pink/40 bg-pink/10 px-4 py-3">This order was cancelled.</p>
      ) : (
        <ol className="mt-8 grid gap-3 sm:grid-cols-5">
          {statusSteps.map((s, i) => (
            <li
              key={s}
              className={`rounded-xl border px-3 py-3 text-center text-sm ${
                i <= current ? "bg-brand border-transparent font-semibold text-white" : "border-white/10 text-mute"
              }`}
            >
              {statusLabels[s]}
            </li>
          ))}
        </ol>
      )}

      <ul className="mt-8 grid gap-2 text-sm">
        {items.map((i) => (
          <li key={i.id} className="flex justify-between gap-4 text-mute">
            <span>{i.name} × {i.qty}</span>
            <span className="text-white">{formatPrice(i.price === null ? null : i.price * i.qty)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex justify-between border-t border-white/10 pt-4">
        <span>Total (cash on delivery)</span>
        <span className="font-bold">{formatPrice(order.total)}</span>
      </div>
      <p className="mt-6 text-sm text-mute">
        Delivering to {order.customerName}, {order.address}
        {order.area ? `, ${order.area}` : ""}.
      </p>
    </div>
  );
}
