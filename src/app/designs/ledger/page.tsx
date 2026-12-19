import CV from "../full/page";
import styles from "../cv/cv.module.css";

export const metadata = { title: "Karun Ram · ledger", robots: { index: false } };

export default function Page() {
  return <div className={styles.ledger}><CV /></div>;
}
