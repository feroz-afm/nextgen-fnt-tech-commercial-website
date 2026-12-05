import "server-only";
import { and, desc, eq } from "drizzle-orm";
import { getDb, hasDatabase, schema } from "@/db";
import type { Post, Product, Project } from "@/db/schema";
import { samplePosts, sampleProducts, sampleProjects } from "./sample-data";

// Read helpers. When DATABASE_URL is not set, they return the sample content
// so the public site can still be previewed.

const now = new Date();

const fallbackProducts: Product[] = sampleProducts.map((p, i) => ({
  id: i + 1,
  image: null,
  active: true,
  createdAt: now,
  ...p,
}));

const fallbackProjects: Project[] = sampleProjects.map((p, i) => ({
  id: i + 1,
  videoUrl: null,
  image: null,
  createdAt: now,
  ...p,
}));

const fallbackPosts: Post[] = samplePosts.map((p, i) => ({ id: i + 1, published: true, createdAt: now, ...p }));

export async function listProducts(): Promise<Product[]> {
  if (!hasDatabase()) return fallbackProducts;
  return getDb()
    .select()
    .from(schema.products)
    .where(eq(schema.products.active, true))
    .orderBy(schema.products.comingSoon, desc(schema.products.createdAt));
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  if (!hasDatabase()) return fallbackProducts.find((p) => p.slug === slug);
  const rows = await getDb()
    .select()
    .from(schema.products)
    .where(and(eq(schema.products.slug, slug), eq(schema.products.active, true)))
    .limit(1);
  return rows[0];
}

export async function listProjects(): Promise<Project[]> {
  if (!hasDatabase()) return fallbackProjects;
  return getDb().select().from(schema.projects).orderBy(desc(schema.projects.createdAt));
}

export async function listPosts(): Promise<Post[]> {
  if (!hasDatabase()) return fallbackPosts;
  return getDb()
    .select()
    .from(schema.posts)
    .where(eq(schema.posts.published, true))
    .orderBy(desc(schema.posts.createdAt));
}

export async function getPost(slug: string): Promise<Post | undefined> {
  if (!hasDatabase()) return fallbackPosts.find((p) => p.slug === slug);
  const rows = await getDb()
    .select()
    .from(schema.posts)
    .where(and(eq(schema.posts.slug, slug), eq(schema.posts.published, true)))
    .limit(1);
  return rows[0];
}
