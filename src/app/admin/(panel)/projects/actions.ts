"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { schema } from "@/db";
import { adminDb, str } from "@/lib/admin";
import { slugify } from "@/lib/format";

export async function createProject(formData: FormData): Promise<void> {
  const db = await adminDb();
  if (!db) return;
  const title = str(formData, "title");
  if (!title) return;
  await db
    .insert(schema.projects)
    .values({
      title,
      slug: slugify(title),
      category: str(formData, "category") || "General",
      description: str(formData, "description"),
      videoUrl: str(formData, "videoUrl") || null,
      image: str(formData, "image") || null,
    })
    .onConflictDoNothing();
  revalidatePath("/admin/projects");
  revalidatePath("/projects");
}

export async function deleteProject(formData: FormData): Promise<void> {
  const db = await adminDb();
  if (!db) return;
  const id = Number(formData.get("id"));
  if (!id) return;
  await db.delete(schema.projects).where(eq(schema.projects.id, id));
  revalidatePath("/admin/projects");
  revalidatePath("/projects");
}
