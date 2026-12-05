"use client";

import Link from "next/link";
import { useCart } from "./cart-provider";

export function CartLink() {
  const { count } = useCart();
  return (
    <Link
      href="/cart"
      className="relative rounded-full border border-white/10 px-4 py-2 text-sm text-mute transition hover:text-white"
      aria-label={`Cart, ${count} items`}
    >
      Cart
      {count > 0 && (
        <span className="bg-brand absolute -top-2 -right-2 grid h-5 min-w-5 place-items-center rounded-full px-1 text-[11px] font-bold text-white">
          {count}
        </span>
      )}
    </Link>
  );
}
