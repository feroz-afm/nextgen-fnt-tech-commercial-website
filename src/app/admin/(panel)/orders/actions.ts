"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { schema } from "@/db";
import type { OrderStatus } from "@/db/schema";
import { adminDb } from "@/lib/admin";

export async function updateOrderStatus(formData: FormData): Promise<void> {
  const db = await adminDb();
  if (!db) return;
  const id = Number(formData.get("id"));
  const status = String(formData.get("status")) as OrderStatus;
  if (!id || !schema.orderStatus.enumValues.includes(status)) return;
  await db.update(schema.orders).set({ status, updatedAt: new Date() }).where(eq(schema.orders.id, id));
  revalidatePath("/admin/orders");
  revalidatePath("/admin");
}
