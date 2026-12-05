"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { schema } from "@/db";
import { adminDb, str } from "@/lib/admin";
import { slugify } from "@/lib/format";

function refresh() {
  revalidatePath("/admin/blog");
  revalidatePath("/blog");
}

export async function createPost(formData: FormData): Promise<void> {
  const db = await adminDb();
  if (!db) return;
  const title = str(formData, "title");
  if (!title) return;
  await db
    .insert(schema.posts)
    .values({
      title,
      slug: slugify(title),
      excerpt: str(formData, "excerpt"),
      body: str(formData, "body"),
      published: formData.get("published") === "on",
    })
    .onConflictDoNothing();
  refresh();
}

export async function togglePublished(formData: FormData): Promise<void> {
  const db = await adminDb();
  if (!db) return;
  const id = Number(formData.get("id"));
  if (!id) return;
  await db
    .update(schema.posts)
    .set({ published: formData.get("published") === "true" })
    .where(eq(schema.posts.id, id));
  refresh();
}

export async function deletePost(formData: FormData): Promise<void> {
  const db = await adminDb();
  if (!db) return;
  const id = Number(formData.get("id"));
  if (!id) return;
  await db.delete(schema.posts).where(eq(schema.posts.id, id));
  refresh();
}
