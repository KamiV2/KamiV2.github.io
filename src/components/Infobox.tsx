import Image from "next/image";
import { infobox, title } from "@/content/article";
import portrait from "@/assets/me.jpg";
import RichText from "./RichText";
import styles from "./Infobox.module.css";

export default function Infobox() {
  return (
    <table className={styles.infobox}>
      <tbody>
        <tr>
          <th colSpan={2} scope="colgroup" className={styles.title}>
            {title}
          </th>
        </tr>
        <tr>
          <td colSpan={2} className={styles.image}>
            <Image src={portrait} alt={infobox.image.alt} width={220} priority />
          </td>
        </tr>
        {infobox.rows.map((row) => (
          <tr key={row.label}>
            <th scope="row">{row.label}</th>
            <td>
              <RichText text={row.value} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
