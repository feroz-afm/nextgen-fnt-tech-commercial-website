"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Magnetic } from "@/components/magnetic";
import { navLinks, site } from "@/lib/site";

/** Sticky glass navbar: logo, menu from `navLinks`, Let's Talk button, and a full-screen mobile menu. */
export function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation and lock page scroll while it is open.
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <header className={`sticky top-0 z-50 border-b transition-colors duration-300 ${scrolled || open ? "border-white/10" : "border-transparent"}`}>
      {/* Glass layer. The blur sits on a child, not the header itself: backdrop-filter on the header
          would make it the containing block of the fixed mobile menu and collapse it. */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 transition-colors duration-300 ${
          scrolled || open ? "bg-[#080b12]/75 backdrop-blur-xl" : "bg-[#080b12]/30 backdrop-blur-md"
        }`}
      />
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} home`}>
          <Image src="/images/logo.png" alt={`${site.name} logo`} width={42} height={42} className="rounded-xl" priority />
          <span className="leading-tight">
            <span className="font-[family-name:var(--font-display)] text-[15px] font-bold tracking-tight">{site.name}</span>
            <small className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-mute sm:block">{site.parent}</small>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`relative rounded-full px-3.5 py-2 text-sm transition ${
                isActive(l.href) ? "text-white" : "text-mute hover:text-white"
              }`}
            >
              {l.label}
              {isActive(l.href) && <span className="bg-brand absolute inset-x-3.5 -bottom-0.5 h-px rounded-full" />}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-block">
            <Magnetic>
              <Link href="/contact" className="btn btn-primary px-5 py-2.5 text-sm">
                Let&apos;s Talk
              </Link>
            </Magnetic>
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 lg:hidden"
          >
            <span className={`absolute h-0.5 w-5 rounded bg-white transition ${open ? "rotate-45" : "-translate-y-1.5"}`} />
            <span className={`absolute h-0.5 w-5 rounded bg-white transition ${open ? "opacity-0" : ""}`} />
            <span className={`absolute h-0.5 w-5 rounded bg-white transition ${open ? "-rotate-45" : "translate-y-1.5"}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto bg-[#080b12]/95 backdrop-blur-xl transition-all duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <nav className="container-x flex flex-col gap-1 py-8" aria-label="Mobile">
          {navLinks.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              className={`flex items-center justify-between border-b border-white/5 py-4 font-[family-name:var(--font-display)] text-2xl font-semibold transition ${
                isActive(l.href) ? "text-pink" : "text-white"
              }`}
            >
              {l.label}
              <span className="font-mono text-xs text-mute">0{i + 1}</span>
            </Link>
          ))}
          <Link href="/contact" className="btn btn-primary mt-8">Let&apos;s Talk</Link>
          <p className="mt-6 font-mono text-xs text-mute">{site.contact.email} · {site.contact.phone}</p>
        </nav>
      </div>
    </header>
  );
}
