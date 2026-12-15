"use client";

import { useCallback } from "react";
import { getProducts, getProductsByCategory } from "@/lib/api/fakestore";
import type { Product, ProductCategory } from "@/types/product";
import { useAsync, type AsyncStatus } from "./useAsync";

export interface UseProductsResult {
  products: Product[];
  status: AsyncStatus;
  isLoading: boolean;
  error: Error | null;
  retry: () => void;
}

function dedupeById(products: Product[]): Product[] {
  const seen = new Set<number>();
  return products.filter((product) => {
    if (seen.has(product.id)) return false;
    seen.add(product.id);
    return true;
  });
}

/**
 * Fetches products, optionally filtered by category (`null` = all).
 * Changing the category cancels the in-flight request.
 * Products are de-duplicated by id as a safety net for the grid.
 */
export function useProducts(category: ProductCategory | null = null): UseProductsResult {
  const load = useCallback(
    async (signal: AbortSignal) => {
      const products = category
        ? await getProductsByCategory(category, { signal })
        : await getProducts({ signal });
      return dedupeById(products);
    },
    [category],
  );

  const { data, ...state } = useAsync(load);
  return { products: data ?? [], ...state };
}
