"use client";

import { useEffect, useState } from "react";

const CONFIRMATION_MS = 1500;

interface AddToCartButtonProps {
  productTitle: string;
}

/**
 * Add to Cart button. Cart functionality is out of scope, so this only shows
 * brief visual confirmation.
 */
export function AddToCartButton({ productTitle }: AddToCartButtonProps) {
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), CONFIRMATION_MS);
    return () => clearTimeout(timer);
  }, [added]);

  return (
    <button
      type="button"
      onClick={() => setAdded(true)}
      aria-label={`Add ${productTitle} to cart`}
      className="w-full rounded-md bg-zinc-900 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 disabled:bg-emerald-600"
      disabled={added}
    >
      <span aria-live="polite">{added ? "Added ✓" : "Add to Cart"}</span>
    </button>
  );
}
