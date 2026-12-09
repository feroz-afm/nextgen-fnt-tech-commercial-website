"use client";

import { useEffect, useState, useTransition } from "react";
import type { OrderStatus } from "@/db/schema";
import { updateOrderStatus } from "./actions";

export type BoardOrder = {
  id: number;
  code: string;
  customerName: string;
  phone: string;
  email: string | null;
  address: string;
  area: string | null;
  notes: string | null;
  status: OrderStatus;
  total: number;
  createdAt: string;
  items: { name: string; qty: number }[];
};

// Board columns follow the order statuses; customers see their own wording on /track.
const columns: { status: OrderStatus; title: string; hint: string; dot: string }[] = [
  { status: "pending", title: "New", hint: "Call to confirm", dot: "bg-pink" },
  { status: "confirmed", title: "To pack", hint: "Confirmed by phone", dot: "bg-org" },
  { status: "processing", title: "Packed", hint: "Ready to ship", dot: "bg-[#5ff0e0]" },
  { status: "shipped", title: "Shipped", hint: "With the courier", dot: "bg-[#2a5bff]" },
  { status: "delivered", title: "Delivered", hint: "Cash collected", dot: "bg-emerald-400" },
];

const allStatuses: { status: OrderStatus; title: string }[] = [...columns, { status: "cancelled", title: "Cancelled" }];

function ago(iso: string): string {
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 60) return `${Math.max(mins, 1)} min ago`;
  if (mins < 60 * 24) return `${Math.round(mins / 60)} h ago`;
  return `${Math.round(mins / 1440)} d ago`;
}

const taka = (n: number) => `৳${n.toLocaleString("en-US")}`;

export function OrderBoard({ initial }: { initial: BoardOrder[] }) {
  const [orders, setOrders] = useState(initial);
  const [dragId, setDragId] = useState<number | null>(null);
  const [over, setOver] = useState<OrderStatus | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [, startTransition] = useTransition();

  useEffect(() => setOrders(initial), [initial]);

  const move = (id: number, status: OrderStatus) => {
    const before = orders;
    if (before.find((o) => o.id === id)?.status === status) return;
    setOrders((list) => list.map((o) => (o.id === id ? { ...o, status } : o)));
    setError("");
    startTransition(async () => {
      try {
        const fd = new FormData();
        fd.set("id", String(id));
        fd.set("status", status);
        await updateOrderStatus(fd);
      } catch {
        setOrders(before);
        setError("Could not update the order. Please try again.");
      }
    });
  };

  const cancelled = orders.filter((o) => o.status === "cancelled");

  return (
    <div>
      {error && <p role="alert" className="mb-4 rounded-xl border border-pink/40 bg-pink/10 px-4 py-2 text-sm">{error}</p>}
      <div className="-mx-2 grid snap-x grid-flow-col auto-cols-[minmax(220px,1fr)] gap-4 overflow-x-auto px-2 pb-4">
        {columns.map((col) => {
          const list = orders.filter((o) => o.status === col.status);
          return (
            <section
              key={col.status}
              aria-label={`${col.title} column`}
              onDragOver={(e) => {
                e.preventDefault();
                setOver(col.status);
              }}
              onDragLeave={() => setOver((s) => (s === col.status ? null : s))}
              onDrop={(e) => {
                e.preventDefault();
                const id = Number(e.dataTransfer.getData("text/plain")) || dragId;
                if (id) move(id, col.status);
                setDragId(null);
                setOver(null);
              }}
              className={`glass flex min-h-[420px] snap-start flex-col p-3 transition ${
                over === col.status ? "border-pink/60 bg-pink/[0.07]" : ""
              }`}
            >
              <header className="mb-3 px-1">
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${col.dot}`} />
                  <h2 className="text-sm font-semibold">{col.title}</h2>
                  <span className="ml-auto rounded-full bg-white/10 px-2 text-xs text-mute">{list.length}</span>
                </div>
                <p className="mt-0.5 text-[11px] text-mute">{col.hint}</p>
              </header>

              <div className="grid gap-3">
                {list.length === 0 && (
                  <p className="rounded-xl border border-dashed border-white/15 p-4 text-center text-xs text-mute">Drop orders here</p>
                )}
                {list.map((o) => (
                  <article
                    key={o.id}
                    draggable
                    onDragStart={(e) => {
                      setDragId(o.id);
                      e.dataTransfer.effectAllowed = "move";
                      e.dataTransfer.setData("text/plain", String(o.id));
                    }}
                    onDragEnd={() => setDragId(null)}
                    className={`cursor-grab rounded-xl border border-white/10 bg-[#15163a]/80 p-3 text-sm shadow-lg transition active:cursor-grabbing ${
                      dragId === o.id ? "opacity-40" : "hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-mute">{o.code}</span>
                      <span className="text-[11px] text-mute">{ago(o.createdAt)}</span>
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="bg-brand grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-bold">
                        {o.customerName.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase()}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-semibold">{o.customerName}</p>
                        <p className="truncate text-xs text-mute">{o.phone}</p>
                      </div>
                    </div>
                    <ul className="mt-2 grid gap-0.5 text-xs text-mute">
                      {o.items.slice(0, 3).map((i, k) => (
                        <li key={k} className="truncate">• {i.name} × {i.qty}</li>
                      ))}
                      {o.items.length > 3 && <li>+{o.items.length - 3} more</li>}
                    </ul>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <strong>{taka(o.total)}</strong>
                      <select
                        value={o.status}
                        onChange={(e) => move(o.id, e.target.value as OrderStatus)}
                        className="w-auto rounded-lg px-2 py-1 text-xs"
                        aria-label={`Status for ${o.code}`}
                      >
                        {allStatuses.map((s) => (
                          <option key={s.status} value={s.status}>{s.title}</option>
                        ))}
                      </select>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpen(open === o.id ? null : o.id)}
                      className="mt-2 text-[11px] text-pink"
                      aria-expanded={open === o.id}
                    >
                      {open === o.id ? "Hide details" : "Details"}
                    </button>
                    {open === o.id && (
                      <div className="mt-2 grid gap-1 border-t border-white/10 pt-2 text-xs text-mute">
                        <p>{o.address}{o.area ? `, ${o.area}` : ""}</p>
                        {o.email && <p>{o.email}</p>}
                        {o.notes && <p className="italic">“{o.notes}”</p>}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {cancelled.length > 0 && (
        <details className="glass mt-4 p-4">
          <summary className="cursor-pointer text-sm font-semibold">Cancelled ({cancelled.length})</summary>
          <ul className="mt-3 grid gap-2 text-sm">
            {cancelled.map((o) => (
              <li key={o.id} className="flex flex-wrap items-center justify-between gap-3 text-mute">
                <span><span className="font-mono text-xs">{o.code}</span> · {o.customerName} · {taka(o.total)}</span>
                <button type="button" onClick={() => move(o.id, "pending")} className="text-xs text-pink">Restore to New</button>
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
