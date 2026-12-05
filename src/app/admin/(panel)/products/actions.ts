"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { schema } from "@/db";
import { adminDb, intOrNull, str } from "@/lib/admin";
import { slugify } from "@/lib/format";

function refresh() {
  revalidatePath("/admin/products");
  revalidatePath("/products");
  revalidatePath("/");
}

export async function createProduct(formData: FormData): Promise<void> {
  const db = await adminDb();
  if (!db) return;
  const name = str(formData, "name");
  if (!name) return;
  await db
    .insert(schema.products)
    .values({
      name,
      slug: slugify(str(formData, "slug") || name),
      category: str(formData, "category") || "General",
      summary: str(formData, "summary"),
      description: str(formData, "description"),
      price: intOrNull(str(formData, "price")),
      stock: intOrNull(str(formData, "stock")) ?? 0,
      image: str(formData, "image") || null,
      comingSoon: formData.get("comingSoon") === "on",
    })
    .onConflictDoNothing();
  refresh();
}

export async function updateProduct(formData: FormData): Promise<void> {
  const db = await adminDb();
  if (!db) return;
  const id = Number(formData.get("id"));
  if (!id) return;
  await db
    .update(schema.products)
    .set({
      price: intOrNull(str(formData, "price")),
      stock: intOrNull(str(formData, "stock")) ?? 0,
      active: formData.get("active") === "on",
      comingSoon: formData.get("comingSoon") === "on",
    })
    .where(eq(schema.products.id, id));
  refresh();
}

export async function deleteProduct(formData: FormData): Promise<void> {
  const db = await adminDb();
  if (!db) return;
  const id = Number(formData.get("id"));
  if (!id) return;
  await db.delete(schema.products).where(eq(schema.products.id, id));
  refresh();
}
