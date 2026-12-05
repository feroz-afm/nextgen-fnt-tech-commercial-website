"use client";

import { useActionState } from "react";
import type { FormState } from "@/lib/validation";
import { login } from "./actions";

const initial: FormState = { ok: false, message: "" };

export default function AdminLoginPage() {
  const [state, action, pending] = useActionState(login, initial);

  return (
    <section className="container-x grid min-h-[60vh] place-items-center py-16">
      <form action={action} className="grid w-full max-w-sm gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-8">
        <div>
          <span className="kicker">Admin</span>
          <h1 className="mt-2 text-2xl font-bold">Sign in</h1>
        </div>
        <label>
          Password
          <input name="password" type="password" required autoComplete="current-password" autoFocus />
        </label>
        {state.message && <p role="alert" className="text-sm text-pink">{state.message}</p>}
        <button className="btn btn-primary" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
      </form>
    </section>
  );
}
