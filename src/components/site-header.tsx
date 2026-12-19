"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import T from "@/i18n/T";
import { navLinks, site } from "@/lib/site";
import { MobileMenu } from "./mobile-menu";
import { LangToggle } from "./ui/lang-toggle";

/** Floating glass pill at the top (same style as the ASD site). Full menu from 1180px; below that a Menu button. */
export function SiteHeader() {
  const pathname = usePathname();
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-5">
      <div className="pointer-events-auto relative w-full max-w-6xl rounded-[1.75rem] border border-line bg-bg/80 shadow-soft backdrop-blur-xl min-[1180px]:rounded-full">
        <div className="flex items-center gap-1.5 px-2.5 py-2 sm:gap-3 sm:px-4">
          <Link href="/" className="focus-ring flex shrink-0 items-center gap-2.5 rounded-full" aria-label={`${site.name}, home`}>
            <Image src="/images/logo.png" alt="" width={38} height={38} className="h-9 w-9 rounded-xl sm:h-[38px] sm:w-[38px]" priority />
            <span className="leading-none">
              <span className="block font-[family-name:var(--font-display)] text-[0.95rem] font-bold tracking-tight whitespace-nowrap sm:text-[1.02rem]">
                NextGen <span className="text-accent">FNT</span> Tech
              </span>
              <span className="mt-1 hidden font-mono text-[0.6rem] text-muted uppercase tracking-telemetry sm:block">{site.tagline}</span>
            </span>
          </Link>

          <nav aria-label="Main" className="ml-auto hidden items-center min-[1180px]:flex">
            {navLinks.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active(n.href) ? "page" : undefined}
                className={`focus-ring relative rounded-full px-3 py-2 text-[0.9rem] font-medium transition-colors ${
                  active(n.href) ? "bg-soft text-accent-text" : "text-muted hover:text-fg"
                }`}
              >
                <T>{n.label}</T>
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-2 min-[1180px]:ml-2">
            <LangToggle />
            <Link href="/contact" className="btn btn-primary focus-ring hidden !px-5 !py-2.5 min-[1180px]:inline-flex">
              <T>Let&apos;s Talk</T>
            </Link>
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
