// Runs before `next build` on Vercel (see "vercel-build" in package.json).
// Creates or updates the database tables and adds the sample content, so a
// fresh deployment works without running commands by hand.
// Skips quietly when DATABASE_URL is not set.
import { execSync } from "node:child_process";

if (!process.env.DATABASE_URL) {
  console.log("[prepare-db] DATABASE_URL not set: skipping database setup.");
  process.exit(0);
}

const run = (cmd) => execSync(cmd, { stdio: "inherit", env: process.env });

// No --force: if a change would delete data, the build stops instead.
console.log("[prepare-db] Applying database schema…");
run("npx drizzle-kit push");

// Adds sample products, projects and a post, but only to an empty database.
console.log("[prepare-db] Adding sample content to a new database…");
run("npx tsx src/db/seed.ts --if-empty");
