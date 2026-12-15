const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function formatPrice(value: number): string {
  return priceFormatter.format(value);
}

/** "men's clothing" → "Men's Clothing" (display only; the API value is unchanged). */
export function formatCategory(category: string): string {
  return category.replace(/(^|\s)\S/g, (match) => match.toUpperCase());
}
