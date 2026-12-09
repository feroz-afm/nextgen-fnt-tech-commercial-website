"use server";

import { randomBytes } from "node:crypto";
import { eq, inArray, sql } from "drizzle-orm";
import { redirect } from "next/navigation";
import { getDb, hasDatabase, schema } from "@/db";
import { addonsTotal, modelForProduct } from "@/components/showcase/showcase-data";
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

  type Line = { product: (typeof rows)[number]; qty: number; unit: number | null; name: string };
  const lines: Line[] = [];
  const qtyByProduct = new Map<number, number>();
  for (const item of data.items) {
    const product = byId.get(item.productId);
    if (!product || !product.active || product.comingSoon) {
      return { ok: false, message: "One of the products in your cart is no longer available. Please update your cart." };
    }

    // Configured robots: check the colour and add-ons, and price them on the server.
    let unit = product.price;
    let name = product.name;
    if (item.color || item.addons?.length) {
      const model = modelForProduct(product.slug);
      const color = model?.colors.find((c) => c.hex.toLowerCase() === item.color?.toLowerCase());
      const addons = item.addons ?? [];
      if (!model || product.price === null || (item.color && !color) || addons.some((id) => !model.addons.some((a) => a.id === id))) {
        return { ok: false, message: `The options for "${product.name}" are no longer available. Please configure it again.` };
      }
      unit = product.price + addonsTotal(model, addons);
      const labels = model.addons.filter((a) => addons.includes(a.id)).map((a) => a.label);
      name = [product.name, color?.name, ...labels].filter(Boolean).join(" · ").slice(0, 200);
    }

    qtyByProduct.set(product.id, (qtyByProduct.get(product.id) ?? 0) + item.qty);
    lines.push({ product, qty: item.qty, unit, name });
  }
  for (const [id, qty] of qtyByProduct) {
    const product = byId.get(id)!;
    if (product.price !== null && product.stock < qty) {
      return { ok: false, message: `Only ${product.stock} of "${product.name}" left in stock.` };
    }
  }

  const total = lines.reduce((sum, l) => sum + (l.unit ?? 0) * l.qty, 0);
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
        name: l.name,
        price: l.unit,
        qty: l.qty,
      })),
    );

    for (const [id, qty] of qtyByProduct) {
      if (byId.get(id)!.price === null) continue;
      await tx
        .update(schema.products)
        .set({ stock: sql`${schema.products.stock} - ${qty}` })
        .where(eq(schema.products.id, id));
    }
  });

  redirect(`/order/${code}?phone=${encodeURIComponent(data.phone)}&new=1`);
}
