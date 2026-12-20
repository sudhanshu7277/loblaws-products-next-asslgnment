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


/// 1. Update address-validation-dialog.component.html (line 38)

// Right now line 38 always renders addressValidationHardReview 
// for all 1004 subcodes. Swap it to use the dedicated Z review key when reasonKey === 
// 'addressValidationReasonZ' so Z gets its exact French sentence (Veuillez vérifier 
// l'adresse et apporter les corrections nécessaires.) while D, H, B, P, M, R, and default/unknown
//  keep addressValidationHardReview:


} @else if (hardValidationPrompt) {
  @if (hardValidationPrompt.reasonKey !== 'addressValidationReasonDefault') {
    <p class="body-2">{{ hardValidationPrompt.reasonKey | translate }}</p>
  }
  <p class="body-2">
    {{ (hardValidationPrompt.reasonKey === 'addressValidationReasonZ'
      ? 'addressValidationReasonZReview'
      : 'addressValidationHardReview') | translate }}
  </p>
}



// 2. Add addressValidationReasonZReview to both JSON files
// src/assets/i18n/fr.json:

"addressValidationReasonZReview": "Veuillez vérifier l'adresse et apporter les corrections nécessaires.",



// src/assets/i18n/en.json:

"addressValidationReasonZReview": "Please review the address and make the required changes.",


// 3. Clean up the commented-out block (lines 83–95)

// In address-validation-dialog.component.html, remove the old commented-out @else footer block
//  (<!-- } @else { ... } -->) so the diff stays clean for review.

