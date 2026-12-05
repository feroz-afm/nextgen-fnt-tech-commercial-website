"use client";

import Link from "next/link";
import { useState } from "react";

export function MobileMenu({ links }: { links: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Toggle menu"
        className="rounded-xl border border-white/10 px-3 py-2 text-sm"
      >
        {open ? "Close" : "Menu"}
      </button>
      {open && (
        <nav className="absolute inset-x-0 top-full border-b border-white/10 bg-deep px-6 py-4" aria-label="Mobile">
          <ul className="grid gap-3">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className="block text-mute hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
