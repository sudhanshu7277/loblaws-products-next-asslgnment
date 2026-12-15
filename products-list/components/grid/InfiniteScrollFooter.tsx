"use client";

import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";

interface InfiniteScrollFooterProps {
  hasMore: boolean;
  onLoadMore: () => void;
  shownCount: number;
  total: number;
}

/**
 * Sits after the grid: its sentinel triggers the next page when scrolled into
 * view. The "Load more" button is a fallback for keyboard users and for
 * browsers where the observer doesn't fire.
 */
export function InfiniteScrollFooter({ hasMore, onLoadMore, shownCount, total }: InfiniteScrollFooterProps) {
  const sentinelRef = useInfiniteScroll({ hasMore, onLoadMore });

  return (
    <div className="flex flex-col items-center gap-3 py-8 text-sm text-zinc-600">
      <p aria-live="polite">
        {hasMore ? `Showing ${shownCount} of ${total} products` : `You've seen all ${total} products`}
      </p>
      {hasMore && (
        <>
          <div ref={sentinelRef} aria-hidden="true" className="h-px w-full" />
          <button
            type="button"
            onClick={onLoadMore}
            className="rounded-md border border-zinc-300 bg-white px-4 py-2 font-medium text-zinc-900 hover:bg-zinc-50"
          >
            Load more
          </button>
        </>
      )}
    </div>
  );
}
