import { desc, inArray } from "drizzle-orm";
import { schema } from "@/db";
import { adminDb } from "@/lib/admin";
import { OrderBoard, type BoardOrder } from "./order-board";

export default async function AdminOrdersPage() {
  const db = await adminDb();
  if (!db) return null;

  const orders = await db.select().from(schema.orders).orderBy(desc(schema.orders.createdAt)).limit(300);
  const items = orders.length
    ? await db
        .select()
        .from(schema.orderItems)
        .where(inArray(schema.orderItems.orderId, orders.map((o) => o.id)))
    : [];

  const board: BoardOrder[] = orders.map((o) => ({
    id: o.id,
    code: o.code,
    customerName: o.customerName,
    phone: o.phone,
    email: o.email,
    address: o.address,
    area: o.area,
    notes: o.notes,
    status: o.status,
    total: o.total,
    createdAt: o.createdAt.toISOString(),
    items: items.filter((i) => i.orderId === o.id).map((i) => ({ name: i.name, qty: i.qty })),
  }));

  return (
    <div>
      <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">Orders</h1>
          <p className="mt-1 text-sm text-mute">Drag a card to the next column, or change its status from the menu. Customers see updates on the tracking page.</p>
        </div>
        <span className="text-sm text-mute">{orders.length} orders</span>
      </header>
      <OrderBoard initial={board} />
    </div>
  );
}
