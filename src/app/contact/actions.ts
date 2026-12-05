"use server";

import { getDb, hasDatabase, schema } from "@/db";
import { contactSchema, fieldErrors, type FormState } from "@/lib/validation";

export async function sendMessage(_prev: FormState, formData: FormData): Promise<FormState> {
  // Honeypot: real visitors never fill this hidden field.
  if (formData.get("website")) return { ok: true, message: "Thanks! We will get back to you soon." };

  const parsed = contactSchema.safeParse({
    name: formData.get("name") ?? "",
    email: formData.get("email") ?? "",
    phone: formData.get("phone") ?? "",
    type: formData.get("type") ?? "general",
    message: formData.get("message") ?? "",
  });
  if (!parsed.success) {
    return { ok: false, message: "Please fix the highlighted fields.", fieldErrors: fieldErrors(parsed.error) };
  }
  if (!hasDatabase()) {
    return { ok: false, message: "Messages cannot be sent yet: the database is not configured." };
  }

  const { phone, ...rest } = parsed.data;
  await getDb()
    .insert(schema.messages)
    .values({ ...rest, phone: phone || null });

  return { ok: true, message: "Thanks! Your message is received. We will get back to you soon." };
}
