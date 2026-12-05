"use client";

import { useEffect } from "react";
import { useCart } from "./cart-provider";

/** Empties the cart once, after an order is placed. */
export function ClearCart() {
  const { clear } = useCart();
  useEffect(() => {
    clear();
  }, [clear]);
  return null;
}
