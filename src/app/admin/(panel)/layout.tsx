import type { Metadata } from "next";
import Image from "next/image";
import { count, eq } from "drizzle-orm";
import { getDb, hasDatabase, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { AdminNav } from "@/components/admin/admin-nav";
import { logout } from "../login/actions";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();

  let unread = 0;
  if (hasDatabase()) {
    const [row] = await getDb().select({ n: count() }).from(schema.messages).where(eq(schema.messages.read, false));
    unread = row.n;
  }

  return (
    <div className="relative isolate overflow-hidden">
      {/* Soft glowing shapes behind the glass panels. */}
      <div className="pointer-events-none absolute -z-10 inset-0">
        <div className="absolute -top-32 right-[-6rem] h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle_at_35%_35%,#ffb066,#d9771f_55%,#7a3a0a)] opacity-80 blur-[2px]" />
        <div className="absolute top-[45%] -right-40 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle_at_40%_40%,#5ff0e0,#1aa3a0_55%,#0b4f55)] opacity-50 blur-xl" />
        <div className="absolute bottom-10 left-[30%] h-64 w-64 rounded-full bg-[#2fd27a] opacity-20 blur-3xl" />
        <div className="absolute top-40 -left-32 h-96 w-96 rounded-full bg-[#2a5bff] opacity-25 blur-3xl" />
      </div>

      <section className="mx-auto grid w-full max-w-[1600px] gap-6 px-6 py-8 lg:grid-cols-[220px_1fr]">
        <aside className="glass h-fit p-4 lg:sticky lg:top-24">
          <div className="mb-5 flex items-center gap-3 px-1">
            <Image src="/images/logo.png" alt="" width={36} height={36} className="rounded-xl" />
            <div className="leading-tight">
              <strong className="text-sm">NextGen FNT</strong>
              <small className="block text-[11px] text-mute">Admin panel</small>
            </div>
          </div>
          <AdminNav unread={unread} />
          <form action={logout} className="mt-4 border-t border-white/10 pt-4">
            <button className="w-full rounded-xl px-3 py-2 text-left text-sm text-mute hover:text-pink">Sign out</button>
          </form>
        </aside>
        <div className="min-w-0">
          {!hasDatabase() ? (
            <p className="glass p-6">
              The database is not configured. Set <code>DATABASE_URL</code> in <code>.env</code>, then run{" "}
              <code>npm run db:push</code> and <code>npm run db:seed</code>.
            </p>
          ) : (
            children
          )}
        </div>
      </section>
    </div>
  );
}
