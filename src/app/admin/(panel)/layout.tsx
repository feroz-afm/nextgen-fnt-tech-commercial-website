import type { Metadata } from "next";
import Link from "next/link";
import { hasDatabase } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { logout } from "../login/actions";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };
export const dynamic = "force-dynamic";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/messages", label: "Messages" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/blog", label: "Blog" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();

  return (
    <section className="container-x grid gap-8 py-10 lg:grid-cols-[200px_1fr]">
      <aside className="h-fit rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <p className="kicker px-2">Admin panel</p>
        <nav className="mt-3 grid gap-1" aria-label="Admin">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-lg px-3 py-2 text-sm text-mute hover:bg-white/5 hover:text-white">
              {l.label}
            </Link>
          ))}
        </nav>
        <form action={logout} className="mt-4 border-t border-white/10 pt-4">
          <button className="w-full rounded-lg px-3 py-2 text-left text-sm text-mute hover:text-pink">Sign out</button>
        </form>
      </aside>
      <div className="min-w-0">
        {!hasDatabase() ? (
          <p className="rounded-2xl border border-org/40 bg-org/10 p-6">
            The database is not configured. Set <code>DATABASE_URL</code> in <code>.env</code>, then run{" "}
            <code>npm run db:push</code> and <code>npm run db:seed</code>.
          </p>
        ) : (
          children
        )}
      </div>
    </section>
  );
}
