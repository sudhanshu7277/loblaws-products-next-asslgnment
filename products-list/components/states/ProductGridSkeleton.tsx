import { GRID_GAP_CLASSES } from "@/components/grid/ProductGrid";

/**
 * The skeleton is in the prerendered HTML, before JS knows the viewport, so it
 * uses CSS breakpoints. Keep in sync with GRID_BREAKPOINTS in config/grid.ts.
 */
const GRID_CLASSES = `grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 ${GRID_GAP_CLASSES}`;

interface ProductGridSkeletonProps {
  count?: number;
}

export function ProductGridSkeleton({ count = 8 }: ProductGridSkeletonProps) {
  return (
    <div role="status" aria-label="Loading products">
      <ul className={GRID_CLASSES} aria-hidden="true">
        {Array.from({ length: count }, (_, i) => (
          <li key={i} className="animate-pulse overflow-hidden rounded-lg border border-zinc-200 bg-white">
            <div className="aspect-square bg-zinc-100" />
            <div className="space-y-2 p-4">
              <div className="h-3 w-1/3 rounded bg-zinc-100" />
              <div className="h-4 w-full rounded bg-zinc-100" />
              <div className="h-4 w-2/3 rounded bg-zinc-100" />
              <div className="h-9 w-full rounded bg-zinc-100" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
