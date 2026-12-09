"use client";

import { useActionState } from "react";
import { FieldError } from "@/components/field-error";
import type { FormState } from "@/lib/validation";
import { sendMessage } from "./actions";

const initial: FormState = { ok: false, message: "" };

export function ContactForm({ defaultType, product, topic }: { defaultType: string; product?: string; topic?: string }) {
  const [state, action, pending] = useActionState(sendMessage, initial);
  const errors = state.fieldErrors ?? {};

  if (state.ok) {
    return <p className="rounded-2xl border border-org/40 bg-org/10 p-6 text-center">{state.message}</p>;
  }

  return (
    <form action={action} className="grid gap-5" noValidate>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-5 sm:grid-cols-2">
        <label>
          Full name *
          <input name="name" required autoComplete="name" />
          <FieldError errors={errors.name} />
        </label>
        <label>
          Email *
          <input name="email" type="email" required autoComplete="email" />
          <FieldError errors={errors.email} />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label>
          Phone
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
        <label>
          I would like to
          <select name="type" defaultValue={defaultType}>
            <option value="general">Ask a general question</option>
            <option value="quote">Request a quote</option>
            <option value="demo">Request a demo</option>
            <option value="course">Enrol in a course</option>
            <option value="lab">Set up a lab or workshop</option>
            <option value="partnership">Discuss a partnership</option>
          </select>
        </label>
      </div>
      <label>
        Message *
        <textarea
          name="message"
          rows={6}
          required
          defaultValue={topic ? `About: ${topic}\n\n` : product ? `I'm interested in: ${product}\n\n` : ""}
          placeholder="Tell us about your idea or question"
        />
        <FieldError errors={errors.message} />
      </label>
      {state.message && (
        <p role="alert" className="rounded-xl border border-pink/40 bg-pink/10 px-4 py-3 text-sm">{state.message}</p>
      )}
      <button className="btn btn-primary justify-self-start" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
