"use server";

import { randomBytes } from "node:crypto";
import { eq, inArray, sql } from "drizzle-orm";
import { redirect } from "next/navigation";
import { getDb, hasDatabase, schema } from "@/db";
import { checkoutSchema, fieldErrors, type FormState } from "@/lib/validation";

function orderCode(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = randomBytes(6);
  return "NG-" + Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
}

export async function placeOrder(_prev: FormState, formData: FormData): Promise<FormState> {
  let items: unknown = [];
  try {
    items = JSON.parse(String(formData.get("items") ?? "[]"));
  } catch {
    return { ok: false, message: "Your cart could not be read. Please refresh and try again." };
  }

  const parsed = checkoutSchema.safeParse({
    name: formData.get("name") ?? "",
    phone: formData.get("phone") ?? "",
    email: formData.get("email") ?? "",
    address: formData.get("address") ?? "",
    area: formData.get("area") ?? "",
    notes: formData.get("notes") ?? "",
    items,
  });
  if (!parsed.success) {
    return { ok: false, message: "Please fix the highlighted fields.", fieldErrors: fieldErrors(parsed.error) };
  }

  if (!hasDatabase()) {
    return { ok: false, message: "Ordering is not available yet: the database is not configured." };
  }

  const data = parsed.data;
  const db = getDb();

  // Never trust prices from the browser: load them from the database.
  const ids = data.items.map((i) => i.productId);
  const rows = await db.select().from(schema.products).where(inArray(schema.products.id, ids));
  const byId = new Map(rows.map((r) => [r.id, r]));

  const lines: { product: (typeof rows)[number]; qty: number }[] = [];
  for (const item of data.items) {
    const product = byId.get(item.productId);
    if (!product || !product.active || product.comingSoon) {
      return { ok: false, message: "One of the products in your cart is no longer available. Please update your cart." };
    }
    if (product.price !== null && product.stock < item.qty) {
      return { ok: false, message: `Only ${product.stock} of "${product.name}" left in stock.` };
    }
    lines.push({ product, qty: item.qty });
  }

  const total = lines.reduce((sum, l) => sum + (l.product.price ?? 0) * l.qty, 0);
  const code = orderCode();

  await db.transaction(async (tx) => {
    const [order] = await tx
      .insert(schema.orders)
      .values({
        code,
        customerName: data.name,
        phone: data.phone,
        email: data.email || null,
        address: data.address,
        area: data.area || null,
        notes: data.notes || null,
        paymentMethod: "cod",
        total,
      })
      .returning({ id: schema.orders.id });

    await tx.insert(schema.orderItems).values(
      lines.map((l) => ({
        orderId: order.id,
        productId: l.product.id,
        name: l.product.name,
        price: l.product.price,
        qty: l.qty,
      })),
    );

    for (const l of lines) {
      if (l.product.price === null) continue;
      await tx
        .update(schema.products)
        .set({ stock: sql`${schema.products.stock} - ${l.qty}` })
        .where(eq(schema.products.id, l.product.id));
    }
  });

  redirect(`/order/${code}?phone=${encodeURIComponent(data.phone)}&new=1`);
}
