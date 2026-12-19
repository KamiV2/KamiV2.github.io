"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

/** Of `ids` (in page order), the last heading scrolled above `offset` px; null while above them all. */
export function useActiveSection(ids: string[], offset = 120): string | null {
  return useSyncExternalStore(
    subscribe,
    () => {
      let active: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < offset) active = id;
      }
      return active;
    },
    () => null,
  );
}
