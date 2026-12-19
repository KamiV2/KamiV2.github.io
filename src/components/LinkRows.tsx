import Arrow from "./Arrow";
import styles from "./LinkRows.module.css";

export type LinkRow = { key: string | number; title: string; href: string; meta?: string[]; description?: string | null };

/** A hairline-divided list of links: title, small metadata line, optional description. */
export default function LinkRows({ rows }: { rows: LinkRow[] }) {
  return (
    <ul className={styles.rows}>
      {rows.map((row) => {
        const external = /^https?:/.test(row.href);
        return (
          <li key={row.key}>
            <a className={styles.row} href={row.href} {...(external ? { rel: "noreferrer" } : {})}>
              <span className={styles.text}>
                <span className={styles.title}>{row.title}</span>
                {row.meta && (
                  <span className={styles.meta}>
                    {row.meta.map((m, i) => (
                      <span key={i}>{m}</span>
                    ))}
                  </span>
                )}
                {row.description && <span className={styles.description}>{row.description}</span>}
              </span>
              <Arrow diagonal={external} className={styles.arrow} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
