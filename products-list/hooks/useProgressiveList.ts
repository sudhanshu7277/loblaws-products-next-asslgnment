"use client";

import { useCallback, useMemo, useState } from "react";
import { INITIAL_ROWS, ROWS_PER_PAGE } from "@/config/grid";

interface Options {
  /** Current grid columns; pages are whole rows. */
  columns: number;
  /** When this changes (e.g. the category filter), the list restarts at page 1. */
  resetKey: string;
}

export interface ProgressiveList<T> {
  visibleItems: T[];
  hasMore: boolean;
  loadMore: () => void;
  total: number;
}

const roundUpToRow = (count: number, columns: number) => Math.ceil(count / columns) * columns;

/**
 * Reveals `items` a page of rows at a time.
 *
 * The API has no pagination, so the full (filtered) list is already in memory
 * and this works out how much of it to show. Slicing one de-duplicated list
 * means a product can never appear twice, and `hasMore` turns false once
 * everything is shown.
 *
 * - Reset on `resetKey` change happens during render (no effect, no flash).
 * - The revealed count never shrinks on resize; it's rounded up to a full row.
 */
export function useProgressiveList<T>(items: T[], { columns, resetKey }: Options): ProgressiveList<T> {
  const [state, setState] = useState({ resetKey, requested: 0 });
  // Reset when the key changes. Must actually overwrite the stored state:
  // only *ignoring* a stale count would bring it back if the user returns to
  // the earlier key (All → Men's → All showed 20, not 8, in testing).
  if (state.resetKey !== resetKey) {
    setState({ resetKey, requested: 0 }); // adjusting state during render
  }
  const requested = state.resetKey === resetKey ? state.requested : 0;

  const initialCount = INITIAL_ROWS * columns;
  const visibleCount = Math.min(roundUpToRow(Math.max(requested, initialCount), columns), items.length);
  const hasMore = visibleCount < items.length;

  const loadMore = useCallback(() => {
    setState({ resetKey, requested: visibleCount + ROWS_PER_PAGE * columns });
  }, [resetKey, visibleCount, columns]);

  // Stable reference between pages so downstream memoisation (grid items) holds.
  const visibleItems = useMemo(() => items.slice(0, visibleCount), [items, visibleCount]);

  return {
    visibleItems,
    hasMore,
    loadMore,
    total: items.length,
  };
}
