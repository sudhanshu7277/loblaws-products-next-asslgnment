import type { RichContentSlot } from "@/types/richContent";

/**
 * Rich content shown inside the product grid.
 *
 * - `afterRow`: change it to move a block (0 = top). No component changes needed.
 *   Rows follow the responsive layout (2 / 3 / 4 columns), so `afterRow: 2`
 *   always means "after the 2nd row" on every screen size.
 * - `whenTooFewRows`: "append" (default) shows the block after the last row
 *   when a list is too short; "hide" leaves it out.
 * - `content`: which component to render and its props.
 */
export const RICH_CONTENT_SLOTS: readonly RichContentSlot[] = [
  {
    id: "holiday-promo",
    afterRow: 2,
    // Short (e.g. filtered) lists still show the banner, after their last row.
    whenTooFewRows: "append",
    content: {
      type: "promoBanner",
      props: {
        eyebrow: "Limited time",
        title: "Holiday deals are here",
        message: "Save up to 30% on selected electronics and clothing.",
        cta: { label: "Shop deals", href: "#" },
        theme: "brand",
      },
    },
  },
  {
    id: "sectionHeader-promo",
    afterRow: 2,
    // Short (e.g. filtered) lists still show the banner, after their last row.
    whenTooFewRows: "append",
    content: {
      type: "sectionHeader",
      props: {title: 'More products', subTitle: 'Keep scrolling'}
    },
  },
];
