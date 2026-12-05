import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

type DB = PostgresJsDatabase<typeof schema>;

const globalForDb = globalThis as unknown as { __db?: DB };

export function hasDatabase(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

/** Lazily creates one shared database client. Throws if DATABASE_URL is missing. */
export function getDb(): DB {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set. Copy .env.example to .env and add your PostgreSQL URL.");
  }
  if (!globalForDb.__db) {
    const client = postgres(process.env.DATABASE_URL, { max: 5, prepare: false });
    globalForDb.__db = drizzle(client, { schema });
  }
  return globalForDb.__db;
}

export { schema };
