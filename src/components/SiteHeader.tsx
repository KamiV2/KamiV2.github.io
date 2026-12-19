"use client";

import { useActiveSection } from "@/lib/useActiveSection";
import styles from "./SiteHeader.module.css";

export default function SiteHeader({ name, items }: { name: string; items: { id: string; title: string }[] }) {
  const active = useActiveSection(items.map((i) => i.id));
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="#top" className={styles.brand}>
          {name}
        </a>
        <nav aria-label="Sections">
          <ul>
            {items.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className={item.id === active ? styles.active : undefined}>
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
