import { defineConfig } from "drizzle-kit";

// Load variables from .env when it exists (Node 21.7+).
try {
  process.loadEnvFile(".env");
} catch {
  /* no .env file; rely on the environment */
}

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL ?? "",
  },
});
