"use client";

import { useSyncExternalStore } from "react";
import styles from "./TableOfContents.module.css";

export type TocItem = { id: string; title: string; number: string; children?: TocItem[] };

const ACTIVE_OFFSET = 100; // px from the top of the viewport

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

function flatten(items: TocItem[]): TocItem[] {
  return items.flatMap((item) => [item, ...flatten(item.children ?? [])]);
}

/** The last heading scrolled past, or null while still in the lead. */
function useActiveId(items: TocItem[]) {
  return useSyncExternalStore(
    subscribe,
    () => {
      let active: string | null = null;
      for (const { id } of flatten(items)) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < ACTIVE_OFFSET) active = id;
      }
      return active;
    },
    () => null,
  );
}

function List({ items, active }: { items: TocItem[]; active: string | null }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          <a href={`#${item.id}`} className={item.id === active ? styles.active : undefined}>
            <span className={styles.number}>{item.number}</span>
            {item.title}
          </a>
          {item.children && <List items={item.children} active={active} />}
        </li>
      ))}
    </ul>
  );
}

export default function TableOfContents({ items }: { items: TocItem[] }) {
  const active = useActiveId(items);
  return (
    <nav className={styles.toc} aria-labelledby="toc-heading">
      <h2 id="toc-heading">Contents</h2>
      <ul>
        <li>
          <a href="#top" className={active === null ? styles.active : undefined}>
            (Top)
          </a>
        </li>
      </ul>
      <List items={items} active={active} />
    </nav>
  );
}
