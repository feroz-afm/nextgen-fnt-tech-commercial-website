import "server-only";
import { getDb, hasDatabase } from "@/db";
import { requireAdmin } from "./auth";

/** Checks the admin session, then returns the database (or null when it is not configured). */
export async function adminDb() {
  await requireAdmin();
  return hasDatabase() ? getDb() : null;
}

export function str(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "").trim();
}

export function intOrNull(value: string): number | null {
  if (value === "") return null;
  const n = Number.parseInt(value, 10);
  return Number.isFinite(n) && n >= 0 ? n : null;
}
