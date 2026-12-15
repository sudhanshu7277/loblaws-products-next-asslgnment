import { ProductTile } from "@/components/product/ProductTile";
import { RichContentRenderer } from "@/components/rich-content/registry";
import type { GridItem } from "@/lib/grid/buildGridItems";

/**
 * Gaps only. Column count comes from `columns` (see config/grid.ts) so the
 * CSS layout and the rich-content row maths can never disagree.
 */
export const GRID_GAP_CLASSES = "gap-3 sm:gap-4 lg:gap-6";

/** Roughly the first row on desktop. */
const EAGER_IMAGE_COUNT = 4;

interface ProductGridProps {
  items: GridItem[];
  columns: number;
}

/** Renders grid items. Knows nothing about where rich content goes or what it is. */
export function ProductGrid({ items, columns }: ProductGridProps) {
  return (
    <ul
      className={`grid ${GRID_GAP_CLASSES}`}
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {items.map((item) =>
        item.kind === "product" ? (
          <li key={item.key}>
            <ProductTile product={item.product} eagerImage={item.productIndex < EAGER_IMAGE_COUNT} />
          </li>
        ) : (
          <li key={item.key} className="col-span-full">
            <RichContentRenderer content={item.content} />
          </li>
        ),
      )}
    </ul>
  );
}
