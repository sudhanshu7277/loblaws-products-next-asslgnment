"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_COLUMNS, GRID_BREAKPOINTS } from "@/config/grid";

const queries = () => GRID_BREAKPOINTS.map(({ minWidth }) => window.matchMedia(`(min-width: ${minWidth}px)`));

function subscribe(onChange: () => void) {
  const mqls = queries();
  mqls.forEach((mql) => mql.addEventListener("change", onChange));
  return () => mqls.forEach((mql) => mql.removeEventListener("change", onChange));
}

function getSnapshot(): number {
  let columns: number = GRID_BREAKPOINTS[0].columns;
  for (const { minWidth, columns: c } of GRID_BREAKPOINTS) {
    if (window.matchMedia(`(min-width: ${minWidth}px)`).matches) columns = c;
  }
  return columns;
}

const getServerSnapshot = () => DEFAULT_COLUMNS;

/** Current number of grid columns, updated live as the viewport crosses a breakpoint. */
export function useColumnCount(): number {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}



/// fr text

"addressValidationReasonZReview": "Please review the address and make the required changes."

