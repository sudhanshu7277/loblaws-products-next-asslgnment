import type { Product } from "@/types/product";
import type { RichContent, RichContentSlot } from "@/types/richContent";

export type GridItem =
  | { kind: "product"; key: string; product: Product; productIndex: number }
  | { kind: "rich"; key: string; content: RichContent };

export interface BuildGridItemsOptions {
  columns: number;
  /**
   * True when `products` is the whole list (nothing left for infinite scroll
   * to reveal). Only then can we tell a list is too short for a slot's row.
   */
  isComplete: boolean;
}

/**
 * Where a slot goes: the product index to insert before, or null to skip.
 *
 * `afterRow: N` → after the first `N * columns` products, so it always lands on
 * a row boundary at the current breakpoint. If those rows aren't there:
 * - more products still to reveal → wait (null) so the slot doesn't jump;
 * - list complete → after the last product ("append", default) or skip ("hide").
 */
function slotIndex(slot: RichContentSlot, productCount: number, { columns, isComplete }: BuildGridItemsOptions) {
  if (!Number.isInteger(slot.afterRow) || slot.afterRow < 0) return null; // ignore invalid config
  const target = slot.afterRow * columns;
  if (target <= productCount) return target;
  if (!isComplete) return null;
  return (slot.whenTooFewRows ?? "append") === "append" ? productCount : null;
}

/**
 * Merges products and rich content slots into a single list for the grid.
 * Pure and framework-free: the grid just renders whatever this returns.
 */
export function buildGridItems(
  products: Product[],
  slots: readonly RichContentSlot[],
  options: BuildGridItemsOptions,
): GridItem[] {
  const resolved = { ...options, columns: Math.max(1, Math.floor(options.columns)) };

  // Product index → slots to insert before that product.
  const slotsByIndex = new Map<number, RichContentSlot[]>();
  for (const slot of slots) {
    const index = slotIndex(slot, products.length, resolved);
    if (index === null) continue;
    slotsByIndex.set(index, [...(slotsByIndex.get(index) ?? []), slot]);
  }

  const items: GridItem[] = [];
  const pushSlotsAt = (index: number) => {
    for (const slot of slotsByIndex.get(index) ?? []) {
      items.push({ kind: "rich", key: `rich-${slot.id}`, content: slot.content });
    }
  };

  products.forEach((product, productIndex) => {
    pushSlotsAt(productIndex);
    items.push({ kind: "product", key: `product-${product.id}`, product, productIndex });
  });
  pushSlotsAt(products.length); // slots after the last row

  return items;
}
