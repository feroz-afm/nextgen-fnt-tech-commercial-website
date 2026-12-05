"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  checkPassword,
  clearLoginFailures,
  createSession,
  destroySession,
  loginAllowed,
  recordLoginFailure,
} from "@/lib/auth";
import type { FormState } from "@/lib/validation";

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const h = await headers();
  const key = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";

  if (!loginAllowed(key)) {
    return { ok: false, message: "Too many attempts. Try again in 15 minutes." };
  }
  if (!checkPassword(String(formData.get("password") ?? ""))) {
    recordLoginFailure(key);
    return { ok: false, message: "Wrong password." };
  }

  clearLoginFailures(key);
  await createSession();
  redirect("/admin");
}

export async function logout(): Promise<void> {
  await destroySession();
  redirect("/admin/login");
}
