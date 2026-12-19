import Image from "next/image";
import { infobox, title } from "@/content/article";
import portrait from "@/assets/me.jpg";
import RichText from "./RichText";
import styles from "./Infobox.module.css";

/** The facts card: portrait, name, then label/value rows. */
export default function Infobox() {
  return (
    <aside className={styles.card} aria-label={`${title} at a glance`}>
      <Image className={styles.photo} src={portrait} alt={infobox.image.alt} sizes="280px" priority />
      <p className={styles.name}>{title}</p>
      <dl>
        {infobox.rows.map((row) => (
          <div key={row.label} className={styles.row}>
            <dt>{row.label}</dt>
            <dd>
              <RichText text={row.value} />
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
