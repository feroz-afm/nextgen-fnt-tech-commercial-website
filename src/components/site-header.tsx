import Image from "next/image";
import Link from "next/link";
import { navGroups, navLinks, site } from "@/lib/site";
import { CartLink } from "@/components/cart/cart-link";
import { MobileMenu } from "@/components/mobile-menu";

/** Sticky header: logo, dropdown menus from `navGroups`, cart link, Build in 3D button and mobile menu. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-deep/70 backdrop-blur-md">
      <div className="container-x flex h-18 items-center justify-between gap-4 py-3">
        <Link href="/" className="flex items-center gap-3 font-bold">
          <Image src="/images/logo.png" alt={`${site.name} logo`} width={44} height={44} className="rounded-xl" />
          <span className="leading-tight">
            {site.name}
            <small className="hidden text-[11px] font-medium tracking-widest text-mute sm:block">A FIKRON GROUP COMPANY</small>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {navGroups.map((g) =>
            g.items ? (
              <div key={g.label} className="group relative">
                <button
                  type="button"
                  className="flex items-center gap-1 rounded-full px-3 py-2 text-sm text-mute transition group-focus-within:text-white group-hover:text-white"
                  aria-haspopup="true"
                >
                  {g.label}
                  <svg viewBox="0 0 12 12" className="h-3 w-3 transition group-hover:rotate-180" aria-hidden="true">
                    <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </button>
                <div className="invisible absolute top-full left-1/2 w-72 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <ul className="grid gap-1 rounded-2xl border border-white/10 bg-deep/95 p-2 shadow-2xl backdrop-blur-xl">
                    {g.items.map((i) => (
                      <li key={i.href}>
                        <Link href={i.href} className="block rounded-xl px-3 py-2.5 transition hover:bg-white/5">
                          <span className="text-sm font-semibold">{i.label}</span>
                          {i.note && <span className="block text-xs text-mute">{i.note}</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link key={g.label} href={g.href!} className="rounded-full px-3 py-2 text-sm text-mute transition hover:text-white">
                {g.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <CartLink />
          <Link href="/configure" className="btn btn-primary hidden px-5 py-2 text-sm sm:inline-flex">
            Build in 3D
          </Link>
          <MobileMenu links={navLinks} />
        </div>
      </div>
    </header>
  );
}
