"use client";

import { useId } from "react";
import { formatCategory } from "@/lib/format";
import type { ProductCategory } from "@/types/product";
import type { AsyncStatus } from "@/hooks/useAsync";

/** Sentinel option value for "All" (never a real category name). */
const ALL_VALUE = "";

interface CategoryFilterProps {
  categories: ProductCategory[];
  /** `null` = All. */
  value: ProductCategory | null;
  onChange: (category: ProductCategory | null) => void;
  status: AsyncStatus;
  onRetry: () => void;
}

/** Native <select> dropdown: accessible and keyboard/mobile friendly. */
export function CategoryFilter({ categories, value, onChange, status, onRetry }: CategoryFilterProps) {
  const id = useId();
  const isLoading = status === "loading";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <label htmlFor={id} className="text-sm font-medium text-zinc-700">
        Category
      </label>
      <select
        id={id}
        value={value ?? ALL_VALUE}
        onChange={(event) => onChange(event.target.value === ALL_VALUE ? null : event.target.value)}
        disabled={isLoading}
        className="min-w-48 rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm focus:border-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-200 disabled:cursor-wait disabled:bg-zinc-50 disabled:text-zinc-400"
      >
        <option value={ALL_VALUE}>{isLoading ? "Loading categories…" : "All"}</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {formatCategory(category)}
          </option>
        ))}
      </select>

      {value !== null && (
        <button
          type="button"
          onClick={() => onChange(null)}
          className="text-sm text-zinc-600 underline underline-offset-2 hover:text-zinc-900"
        >
          Clear
        </button>
      )}

      {status === "error" && (
        <p role="alert" className="text-sm text-red-700">
          Couldn&apos;t load categories.{" "}
          <button type="button" onClick={onRetry} className="font-medium underline underline-offset-2">
            Retry
          </button>
        </p>
      )}
    </div>
  );
}
