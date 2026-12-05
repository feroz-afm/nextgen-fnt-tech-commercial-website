"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { schema } from "@/db";
import { adminDb } from "@/lib/admin";

export async function toggleRead(formData: FormData): Promise<void> {
  const db = await adminDb();
  if (!db) return;
  const id = Number(formData.get("id"));
  if (!id) return;
  await db
    .update(schema.messages)
    .set({ read: formData.get("read") === "true" })
    .where(eq(schema.messages.id, id));
  revalidatePath("/admin/messages");
  revalidatePath("/admin");
}

export async function deleteMessage(formData: FormData): Promise<void> {
  const db = await adminDb();
  if (!db) return;
  const id = Number(formData.get("id"));
  if (!id) return;
  await db.delete(schema.messages).where(eq(schema.messages.id, id));
  revalidatePath("/admin/messages");
}
