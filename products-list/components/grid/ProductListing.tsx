"use client";

import { useMemo, useState, type ReactNode } from "react";
import { CategoryFilter } from "@/components/filters/CategoryFilter";
import { RICH_CONTENT_SLOTS } from "@/config/richContent";
import { useColumnCount } from "@/hooks/useColumnCount";
import { useProgressiveList } from "@/hooks/useProgressiveList";
import { buildGridItems } from "@/lib/grid/buildGridItems";
import { ProductGridSkeleton } from "@/components/states/ProductGridSkeleton";
import { StatusMessage } from "@/components/states/StatusMessage";
import type { AsyncStatus } from "@/hooks/useAsync";
import { useCategories } from "@/hooks/useCategories";
import { useProducts } from "@/hooks/useProducts";
import { formatCategory } from "@/lib/format";
import type { ProductCategory } from "@/types/product";
import { InfiniteScrollFooter } from "./InfiniteScrollFooter";
import { ProductGrid } from "./ProductGrid";

/**
 * Client container: wires the pieces together.
 *   filter → useProducts → useProgressiveList (infinite scroll)
 *          → buildGridItems (rich content) → ProductGrid
 */
export function ProductListing() {
  const [category, setCategory] = useState<ProductCategory | null>(null);
  const categoriesState = useCategories();
  const { products, status, error, retry } = useProducts(category);
  const columns = useColumnCount();

  const { visibleItems, hasMore, loadMore, total } = useProgressiveList(products, {
    columns,
    resetKey: category ?? "*",
  });

  // Rich content is placed among the products shown so far, so a slot
  // appears as soon as the rows before it have been revealed (or at the end
  // of a list that's too short, once everything is shown).
  const gridItems = useMemo(
    () => buildGridItems(visibleItems, RICH_CONTENT_SLOTS, { columns, isComplete: !hasMore }),
    [visibleItems, columns, hasMore],
  );

  return (
    <section aria-label="Product listing" className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <CategoryFilter
          categories={categoriesState.categories}
          value={category}
          onChange={setCategory}
          status={categoriesState.status}
          onRetry={categoriesState.retry}
        />
        {status === "success" && (
          <p className="text-sm text-zinc-600" aria-live="polite">
            {products.length} {products.length === 1 ? "product" : "products"}
          </p>
        )}
      </div>

      <ListingBody
        status={status}
        productsCount={products.length}
        errorMessage={error?.message}
        onRetry={retry}
        onClearFilter={category ? () => setCategory(null) : undefined}
        emptyDescription={
          category ? `No products in ${formatCategory(category)}.` : "No products are available right now."
        }
      >
        <ProductGrid items={gridItems} columns={columns} />
        <InfiniteScrollFooter
          hasMore={hasMore}
          onLoadMore={loadMore}
          shownCount={visibleItems.length}
          total={total}
        />
      </ListingBody>
    </section>
  );
}

interface ListingBodyProps {
  status: AsyncStatus;
  productsCount: number;
  errorMessage?: string;
  onRetry: () => void;
  onClearFilter?: () => void;
  emptyDescription: string;
  children: ReactNode;
}

/** Loading → error → empty → content. */
function ListingBody({
  status,
  productsCount,
  errorMessage,
  onRetry,
  onClearFilter,
  emptyDescription,
  children,
}: ListingBodyProps) {
  if (status === "loading") return <ProductGridSkeleton />;

  if (status === "error") {
    return (
      <StatusMessage
        tone="error"
        title="We couldn't load products"
        description={errorMessage}
        action={{ label: "Try again", onClick: onRetry }}
      />
    );
  }

  if (productsCount === 0) {
    return (
      <StatusMessage
        title="No products found"
        description={emptyDescription}
        action={onClearFilter ? { label: "Show all products", onClick: onClearFilter } : undefined}
      />
    );
  }

  return children;
}
