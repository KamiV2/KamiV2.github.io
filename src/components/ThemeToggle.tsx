"use client";

import { useSyncExternalStore } from "react";
import styles from "./ThemeToggle.module.css";

// The theme lives on <html data-theme="...">. An inline script in the root
// layout restores the saved choice before first paint, so there is no flash.
const root = () => document.documentElement;

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(root(), { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

export default function ThemeToggle() {
  const isDark = useSyncExternalStore(
    subscribe,
    () => root().dataset.theme === "dark",
    () => false,
  );

  const toggle = () => {
    const theme = isDark ? "light" : "dark";
    root().dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Storage can be unavailable (e.g. private mode); the toggle still works.
    }
  };

  return (
    <label className={styles.switch}>
      <input type="checkbox" checked={isDark} onChange={toggle} aria-label="Dark mode" />
      <span className={styles.slider} />
    </label>
  );
}
