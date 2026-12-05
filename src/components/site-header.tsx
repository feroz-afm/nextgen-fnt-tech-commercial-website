import Image from "next/image";
import Link from "next/link";
import { navLinks, site } from "@/lib/site";
import { CartLink } from "@/components/cart/cart-link";
import { MobileMenu } from "@/components/mobile-menu";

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

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm text-mute transition hover:text-white">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <CartLink />
          <Link href="/products" className="btn btn-primary hidden px-5 py-2 text-sm sm:inline-flex">
            Shop now
          </Link>
          <MobileMenu links={navLinks} />
        </div>
      </div>
    </header>
  );
}
