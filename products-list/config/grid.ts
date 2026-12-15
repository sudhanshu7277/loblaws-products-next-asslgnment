/**
 * Responsive grid columns: the single source of truth for how many products
 * sit in a row. The grid uses it for its CSS columns, and the rich-content
 * layout uses it to turn "after row N" into a position in the list.
 *
 * Ordered from smallest to largest viewport.
 */
export const GRID_BREAKPOINTS = [
  { minWidth: 0, columns: 2 },
  { minWidth: 640, columns: 3 },
  { minWidth: 1024, columns: 4 },
] as const;

/** Used before the viewport is known (server render / first paint). */
export const DEFAULT_COLUMNS = 4;

/**
 * Infinite scroll page sizes, in rows (not products) so every page ends on a
 * complete row at any breakpoint, which keeps rich-content placement stable.
 */
export const INITIAL_ROWS = 2;
export const ROWS_PER_PAGE = 2;
/** Start revealing the next page this far before the end of the grid is visible. */
export const INFINITE_SCROLL_OFFSET_PX = 300;

/** `sizes` hint for product images, derived from the breakpoints above. */
export const PRODUCT_IMAGE_SIZES = [...GRID_BREAKPOINTS]
  .reverse()
  .map(({ minWidth, columns }) => {
    const width = `${Math.round(100 / columns)}vw`;
    return minWidth > 0 ? `(min-width: ${minWidth}px) ${width}` : width;
  })
  .join(", ");
