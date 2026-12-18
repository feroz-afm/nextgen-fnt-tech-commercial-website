"use client";

import { useActionState } from "react";
import { FieldError } from "@/components/field-error";
import type { FormState } from "@/lib/validation";
import { sendMessage } from "./actions";

const initial: FormState = { ok: false, message: "" };

/** Name, email, subject and message. Submits to a server action that stores the message. */
export function ContactForm({ subject }: { subject?: string }) {
  const [state, action, pending] = useActionState(sendMessage, initial);
  const errors = state.fieldErrors ?? {};

  if (state.ok) {
    return (
      <div role="status" className="rounded-3xl border border-pink/40 bg-pink/10 p-8 text-center">
        <p className="text-lg font-semibold">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} className="grid gap-5" noValidate>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-5 sm:grid-cols-2">
        <label>
          Name *
          <input name="name" required autoComplete="name" aria-invalid={!!errors.name} />
          <FieldError errors={errors.name} />
        </label>
        <label>
          Email *
          <input name="email" type="email" required autoComplete="email" aria-invalid={!!errors.email} />
          <FieldError errors={errors.email} />
        </label>
      </div>
      <label>
        Subject *
        <input name="subject" required defaultValue={subject} aria-invalid={!!errors.subject} />
        <FieldError errors={errors.subject} />
      </label>
      <label>
        Message *
        <textarea name="message" rows={6} required placeholder="Tell us about your idea or question" aria-invalid={!!errors.message} />
        <FieldError errors={errors.message} />
      </label>
      {state.message && (
        <p role="alert" className="rounded-xl border border-org/40 bg-org/10 px-4 py-3 text-sm">{state.message}</p>
      )}
      <button className="btn btn-primary justify-self-start" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
