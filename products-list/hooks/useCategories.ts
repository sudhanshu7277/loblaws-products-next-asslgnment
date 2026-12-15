"use client";

import { useCallback } from "react";
import { getCategories } from "@/lib/api/fakestore";
import type { ProductCategory } from "@/types/product";
import { useAsync, type AsyncStatus } from "./useAsync";

export interface UseCategoriesResult {
  categories: ProductCategory[];
  status: AsyncStatus;
  error: Error | null;
  retry: () => void;
}

/** Fetches the list of product categories for the filter. */
export function useCategories(): UseCategoriesResult {
  const load = useCallback((signal: AbortSignal) => getCategories({ signal }), []);
  const { data, status, error, retry } = useAsync(load);
  return { categories: data ?? [], status, error, retry };
}
