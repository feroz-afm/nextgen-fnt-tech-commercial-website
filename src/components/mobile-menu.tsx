"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import T from "@/i18n/T";
import { moreLinks, navLinks } from "@/lib/site";

/** Menu button and a panel listing every page with one line on what it holds. Closes on Escape, outside click and navigation. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={box} className="min-[1180px]:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        aria-label="Menu"
        className="btn btn-primary focus-ring !gap-1.5 !px-3 !py-2 sm:!px-4"
      >
        {open ? <X size={16} aria-hidden /> : <Menu size={16} aria-hidden />}
        <span className="hidden sm:inline">
          <T>Menu</T>
        </span>
      </button>
      {open ? (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="rise absolute inset-x-0 top-full mt-2 max-h-[78vh] overflow-y-auto rounded-3xl border border-line bg-surface p-3 shadow-soft sm:p-4"
        >
          <ul className="grid gap-1 sm:grid-cols-2">
            {navLinks.map((it) => (
              <li key={it.href}>
                <Link
                  href={it.href}
                  onClick={() => setOpen(false)}
                  className={`focus-ring flex h-full flex-col rounded-2xl px-3.5 py-3 hover:bg-soft ${pathname === it.href ? "bg-soft" : ""}`}
                >
                  <span className="block text-base leading-snug font-semibold">
                    <T>{it.label}</T>
                  </span>
                  {it.summary ? (
                    <span className="mt-0.5 block text-sm leading-snug text-muted">
                      <T>{it.summary}</T>
                    </span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line px-3.5 pt-3">
            <p className="eyebrow mr-1">
              <T>Also</T>
            </p>
            {moreLinks.map((m) => (
              <Link
                key={m.href}
                href={m.href}
                onClick={() => setOpen(false)}
                className="focus-ring inline-block rounded-full border border-line px-3 py-1.5 text-sm hover:border-accent hover:bg-soft"
              >
                <T>{m.label}</T>
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </div>
  );
}
