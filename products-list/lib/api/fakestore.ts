import type { Product, ProductCategory } from "@/types/product";

/**
 * Thin, typed client for the Fake Store API.
 *
 * Note: the API has no offset/cursor pagination (only `?limit=`), and holds
 * ~20 products in total, so callers fetch the full (filtered) list and
 * paginate on the client.
 */

const BASE_URL = "https://fakestoreapi.com";
const REQUEST_TIMEOUT_MS = 10_000;

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export interface RequestOptions {
  /** Lets callers cancel in-flight requests (e.g. when the filter changes). */
  signal?: AbortSignal;
}

async function request<T>(path: string, { signal }: RequestOptions = {}): Promise<T> {
  const timeout = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
  const combinedSignal = signal ? AbortSignal.any([signal, timeout]) : timeout;

  let response: Response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      signal: combinedSignal,
      headers: { Accept: "application/json" },
    });
  } catch (error) {
    // Caller-initiated cancellation: re-throw untouched so it can be ignored upstream.
    if (signal?.aborted) throw error;
    if (timeout.aborted) throw new ApiError("The request timed out. Please try again.");
    throw new ApiError("Unable to reach the product service. Check your connection.");
  }

  if (!response.ok) {
    throw new ApiError(`Request failed with status ${response.status}.`, response.status);
  }

  try {
    return (await response.json()) as T;
  } catch {
    throw new ApiError("Received an invalid response from the product service.", response.status);
  }
}

export function getProducts(options?: RequestOptions): Promise<Product[]> {
  return request<Product[]>("/products", options);
}

export function getCategories(options?: RequestOptions): Promise<ProductCategory[]> {
  return request<ProductCategory[]>("/products/categories", options);
}

export function getProductsByCategory(
  category: ProductCategory,
  options?: RequestOptions,
): Promise<Product[]> {
  // Categories contain spaces and apostrophes (e.g. "men's clothing").
  return request<Product[]>(`/products/category/${encodeURIComponent(category)}`, options);
}
