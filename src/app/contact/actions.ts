"use server";

import { getDb, hasDatabase, schema } from "@/db";
import { site } from "@/lib/site";
import { contactSchema, fieldErrors, type FormState } from "@/lib/validation";

/**
 * Saves a contact message to the database, where it appears in Admin → Messages.
 * No email is sent. Without DATABASE_URL the form says so and offers the email address instead.
 */
export async function sendMessage(_prev: FormState, formData: FormData): Promise<FormState> {
  // Honeypot: real visitors never fill this hidden field.
  if (formData.get("website")) return { ok: true, message: "Thanks! Your message is received." };

  const parsed = contactSchema.safeParse({
    name: formData.get("name") ?? "",
    email: formData.get("email") ?? "",
    subject: formData.get("subject") ?? "",
    message: formData.get("message") ?? "",
  });
  if (!parsed.success) {
    return { ok: false, message: "Please fix the highlighted fields.", fieldErrors: fieldErrors(parsed.error) };
  }
  if (!hasDatabase()) {
    return {
      ok: false,
      message: `The online form is not connected yet, so this message was not sent. Please email us at ${site.contact.email} instead.`,
    };
  }

  await getDb().insert(schema.messages).values({ ...parsed.data, type: "general" });

  return { ok: true, message: "Thank you! Your message has been received. We will get back to you soon." };
}
