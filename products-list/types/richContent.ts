/**
 * Rich content = full-width, non-product components placed inside the grid.
 *
 * To add a new type:
 *   1. Add its props to `RichContentPropsMap` below.
 *   2. Build the component in components/rich-content/.
 *   3. Register it in components/rich-content/registry.ts (TypeScript errors until you do).
 *   4. Use it in config/richContent.ts.
 * The grid and layout logic don't change.
 */

export interface PromoBannerProps {
  eyebrow?: string;
  title: string;
  message?: string;
  cta?: { label: string; href: string };
  theme?: "brand" | "dark" | "light";
}

export interface SectionHeaderProps {
  title: string;
  subTitle?: string;
}

/** Every rich content type and its props. */
export interface RichContentPropsMap {
  promoBanner: PromoBannerProps;
  sectionHeader: SectionHeaderProps;
}

export type RichContentType = keyof RichContentPropsMap;

/** Discriminated union: `{ type: "promoBanner", props: PromoBannerProps } | ...` */
export type RichContent = {
  [K in RichContentType]: { type: K; props: RichContentPropsMap[K] };
}[RichContentType];

/** Where a piece of rich content goes in the grid. */
export interface RichContentSlot {
  /** Stable, unique id (used as the React key). */
  id: string;
  /**
   * Insert after this many complete product rows (0 = top of the grid).
   * Rows are counted at the current column count, so the slot follows the
   * responsive layout.
   */
  afterRow: number;
  /**
   * What to do when the full list has fewer rows than `afterRow`
   * (e.g. a filtered category with only 4 products):
   * - "append" (default): show it after the last row.
   * - "hide": leave it out.
   * While infinite scroll still has rows to reveal, the slot waits for its row.
   */
  whenTooFewRows?: "append" | "hide";
  content: RichContent;
}
