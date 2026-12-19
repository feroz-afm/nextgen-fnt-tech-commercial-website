"use client";

import { CheckCircle2, Send } from "lucide-react";
import { useActionState } from "react";
import T from "@/i18n/T";
import { FieldError } from "@/components/field-error";
import type { FormState } from "@/lib/validation";
import { sendMessage } from "./actions";

const initial: FormState = { ok: false, message: "" };

/** Name, email, subject and message. Submits to a server action that stores the message for the admin inbox. */
export function ContactForm({ subject }: { subject?: string }) {
  const [state, action, pending] = useActionState(sendMessage, initial);
  const errors = state.fieldErrors ?? {};

  if (state.ok) {
    return (
      <div role="status" className="rounded-2xl border border-teal/40 bg-teal/10 p-8 text-center">
        <CheckCircle2 aria-hidden className="mx-auto h-10 w-10 text-teal" />
        <p className="mt-3 text-lg font-semibold">
          <T>{state.message}</T>
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="grid gap-5" noValidate>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="field-label">
          <span>
            <T>Name</T> *
          </span>
          <input name="name" required autoComplete="name" aria-invalid={!!errors.name} className="field" />
          <FieldError errors={errors.name} />
        </label>
        <label className="field-label">
          <span>
            <T>Email</T> *
          </span>
          <input name="email" type="email" required autoComplete="email" aria-invalid={!!errors.email} className="field" />
          <FieldError errors={errors.email} />
        </label>
      </div>
      <label className="field-label">
        <span>
          <T>Subject</T> *
        </span>
        <input name="subject" required defaultValue={subject} aria-invalid={!!errors.subject} className="field" />
        <FieldError errors={errors.subject} />
      </label>
      <label className="field-label">
        <span>
          <T>Message</T> *
        </span>
        <textarea name="message" rows={6} required aria-invalid={!!errors.message} className="field" />
        <FieldError errors={errors.message} />
      </label>
      {state.message ? (
        <p role="alert" className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <T>{state.message}</T>
        </p>
      ) : null}
      <button className="btn btn-primary focus-ring justify-self-start" disabled={pending}>
        <Send size={15} aria-hidden /> {pending ? <T>Sending…</T> : <T>Send message</T>}
      </button>
    </form>
  );
}
