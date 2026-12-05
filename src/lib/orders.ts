import "server-only";
import { and, eq } from "drizzle-orm";
import { getDb, hasDatabase, schema } from "@/db";
import type { Order, OrderItem, OrderStatus } from "@/db/schema";

export const statusSteps: OrderStatus[] = ["pending", "confirmed", "processing", "shipped", "delivered"];

export const statusLabels: Record<OrderStatus, string> = {
  pending: "Order received",
  confirmed: "Confirmed",
  processing: "Processing",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

function normalisePhone(phone: string): string {
  return phone.replace(/[^0-9]/g, "").slice(-10);
}

/** Finds an order by code, only when the phone number matches, so codes alone cannot reveal orders. */
export async function findOrderForCustomer(
  code: string,
  phone: string,
): Promise<{ order: Order; items: OrderItem[] } | null> {
  if (!hasDatabase() || !code || !phone) return null;
  const db = getDb();
  const [order] = await db
    .select()
    .from(schema.orders)
    .where(and(eq(schema.orders.code, code.toUpperCase())))
    .limit(1);
  if (!order || normalisePhone(order.phone) !== normalisePhone(phone)) return null;
  const items = await db.select().from(schema.orderItems).where(eq(schema.orderItems.orderId, order.id));
  return { order, items };
}
