"use client";

import Image from "next/image";
import { useActionState } from "react";
import type { FormState } from "@/lib/validation";
import { login } from "./actions";

const initial: FormState = { ok: false, message: "" };

export default function AdminLoginPage() {
  const [state, action, pending] = useActionState(login, initial);

  return (
    <section className="relative grid min-h-[78vh] place-items-center overflow-hidden px-6 py-16">
      <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-mag/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 -bottom-28 h-96 w-96 rounded-full bg-org/20 blur-3xl" />

      <div className="neon-card w-full max-w-sm">
        <form action={action} className="neon-inner grid gap-7 px-8 py-10">
          <div className="text-center">
            <Image src="/images/logo.png" alt="" width={56} height={56} className="mx-auto rounded-2xl" />
            <h1 className="mt-4 text-2xl font-bold">Sign in</h1>
            <p className="mt-1 text-sm text-mute">NextGen FNT Tech admin panel</p>
          </div>

          <label className="float-field">
            <input name="password" type="password" required autoComplete="current-password" placeholder=" " autoFocus />
            <span>Password</span>
          </label>

          {state.message && (
            <p role="alert" className="-mt-3 text-sm text-pink">{state.message}</p>
          )}

          <button className="btn btn-primary w-full" disabled={pending}>
            {pending ? "Signing in…" : "Login"}
          </button>
        </form>
      </div>
    </section>
  );
}
