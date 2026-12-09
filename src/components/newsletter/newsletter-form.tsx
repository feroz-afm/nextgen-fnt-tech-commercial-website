"use client";

import { useActionState } from "react";
import type { FormState } from "@/lib/validation";
import { subscribe } from "./actions";

const initial: FormState = { ok: false, message: "" };

export function NewsletterForm() {
  const [state, action, pending] = useActionState(subscribe, initial);
  if (state.ok) return <p className="text-sm text-org">{state.message}</p>;
  return (
    <form action={action} className="grid gap-2">
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="flex gap-2">
        <input name="email" type="email" required placeholder="you@example.com" aria-label="Email for newsletter" className="min-w-0 py-2.5" />
        <button className="btn btn-primary shrink-0 px-4 py-2.5 text-sm" disabled={pending}>
          {pending ? "…" : "Subscribe"}
        </button>
      </div>
      {state.message && <p role="alert" className="text-xs text-pink">{state.message}</p>}
    </form>
  );
}
