// Seeds the database with placeholder products, projects and a first blog post.
// Run with: npm run db:seed   (after npm run db:push)
try {
  process.loadEnvFile(".env");
} catch {
  /* no .env file; rely on the environment */
}

import { getDb, schema } from "./index";
import { samplePosts, sampleProducts, sampleProjects } from "../lib/sample-data";

async function main() {
  const db = getDb();

  // With --if-empty (used on Vercel), only seed a brand-new database, so
  // sample products you deleted in the admin panel don't come back.
  if (process.argv.includes("--if-empty")) {
    const existing = await db.select({ id: schema.products.id }).from(schema.products).limit(1);
    if (existing.length > 0) {
      console.log("Database already has products: skipping sample content.");
      process.exit(0);
    }
  }

  await db.insert(schema.products).values(sampleProducts).onConflictDoNothing();
  await db.insert(schema.projects).values(sampleProjects).onConflictDoNothing();
  await db.insert(schema.posts).values(samplePosts).onConflictDoNothing();

  console.log("Seed complete.");
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
