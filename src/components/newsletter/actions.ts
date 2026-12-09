"use server";

import { z } from "zod";
import { getDb, hasDatabase, schema } from "@/db";
import type { FormState } from "@/lib/validation";

const emailSchema = z.email().max(200);

export async function subscribe(_prev: FormState, formData: FormData): Promise<FormState> {
  // Honeypot for bots.
  if (formData.get("company")) return { ok: true, message: "Thanks for subscribing!" };
  const parsed = emailSchema.safeParse(String(formData.get("email") ?? "").trim().toLowerCase());
  if (!parsed.success) return { ok: false, message: "Please enter a valid email." };
  if (!hasDatabase()) return { ok: false, message: "Signup is not available yet." };
  await getDb().insert(schema.subscribers).values({ email: parsed.data }).onConflictDoNothing();
  return { ok: true, message: "Thanks! You'll hear about new robots, courses and offers." };
}
