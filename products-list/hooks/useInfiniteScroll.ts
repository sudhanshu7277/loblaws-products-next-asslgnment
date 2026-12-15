"use client";

import { useEffect, useState } from "react";
import { INFINITE_SCROLL_OFFSET_PX } from "@/config/grid";

interface Options {
  hasMore: boolean;
  onLoadMore: () => void;
  /** Load the next page when the sentinel is within this many px of the viewport. */
  offsetPx?: number;
}

function isNearViewport(element: Element, offsetPx: number): boolean {
  const rect = element.getBoundingClientRect();
  return rect.top <= window.innerHeight + offsetPx && rect.bottom >= -offsetPx;
}

/**
 * Calls `onLoadMore` when the returned sentinel ref gets near the viewport.
 *
 * Two triggers:
 *  1. After each page renders (`onLoadMore` changes), measure the sentinel
 *     directly. If it's still in view (the page didn't fill the screen), load
 *     the next page right away. The measurement is post-layout, so this stops
 *     as soon as the screen is filled.
 *  2. Otherwise, an IntersectionObserver waits for the user to scroll to it.
 *
 * Why not rely on the observer alone: a newly created observer isn't
 * guaranteed to report an already-visible target promptly, which stalled
 * loading in testing (16 of 20 products on a tall viewport).
 * Does nothing once `hasMore` is false.
 */
export function useInfiniteScroll({
  hasMore,
  onLoadMore,
  offsetPx = INFINITE_SCROLL_OFFSET_PX,
}: Options): (node: HTMLElement | null) => void {
  const [sentinel, setSentinel] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (!sentinel || !hasMore) return;

    if (isNearViewport(sentinel, offsetPx)) {
      onLoadMore();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect(); // one page per trigger; the effect re-arms after the update
          onLoadMore();
        }
      },
      { rootMargin: `${offsetPx}px 0px` },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [sentinel, hasMore, onLoadMore, offsetPx]);

  return setSentinel;
}
