"use client";

import { useActiveSection } from "@/lib/useActiveSection";
import styles from "./TableOfContents.module.css";

export type TocItem = { id: string; title: string; number: string; children?: TocItem[] };

function flatten(items: TocItem[]): TocItem[] {
  return items.flatMap((item) => [item, ...flatten(item.children ?? [])]);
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

export default function TableOfContents({ items, heading = true }: { items: TocItem[]; heading?: boolean }) {
  const active = useActiveSection(flatten(items).map((i) => i.id));
  return (
    <nav className={styles.toc} aria-label="Contents">
      {heading && <p className={styles.heading}>Contents</p>}
      <List items={items} active={active} />
    </nav>
  );
}
