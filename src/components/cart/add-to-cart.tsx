"use client";

import { useState } from "react";
import { useCart, type CartItem } from "./cart-provider";

export function AddToCart({ product, disabled }: { product: Omit<CartItem, "qty">; disabled?: boolean }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (disabled) {
    return <span className="rounded-full border border-org px-4 py-2 text-sm text-org">Coming soon</span>;
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <input
        type="number"
        min={1}
        max={99}
        value={qty}
        onChange={(e) => setQty(Math.max(1, Math.min(99, Number(e.target.value) || 1)))}
        className="w-20"
        aria-label="Quantity"
      />
      <button
        type="button"
        className="btn btn-primary"
        onClick={() => {
          add(product, qty);
          setAdded(true);
          setTimeout(() => setAdded(false), 1800);
        }}
      >
        {added ? "Added ✓" : "Add to cart"}
      </button>
    </div>
  );
}
