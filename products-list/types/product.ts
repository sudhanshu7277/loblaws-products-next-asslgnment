/**
 * Domain types for the Fake Store API (https://fakestoreapi.com).
 */

/** Categories are returned dynamically by the API (e.g. "men's clothing"). */
export type ProductCategory = string;

export interface ProductRating {
  /** Average rating, 0–5. */
  rate: number;
  /** Number of reviews. */
  count: number;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: ProductCategory;
  /** Absolute image URL hosted on fakestoreapi.com. */
  image: string;
  rating: ProductRating;
}
