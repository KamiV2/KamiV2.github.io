import type { Metadata } from "next";
import Link from "next/link";
import styles from "./index.module.css";

export const metadata: Metadata = { title: "Designs", robots: { index: false } };

const designs = [
  { href: "/designs/folio/", name: "Folio", font: "Source Serif", note: "CV with italic labels and cobalt links." },
  { href: "/designs/ledger/", name: "Ledger", font: "Source Serif + mono", note: "CV with numbered sections and fine rules." },
  { href: "/designs/vellum/", name: "Vellum", font: "Times + mono", note: "An engraved tree, cobalt ink and a short research abstract." },
  { href: "/designs/orbit/", name: "Orbit", font: "Helvetica + mono", note: "A mathematical line drawing on a black background." },
  { href: "/designs/letter/", name: "Letter", font: "Charter", note: "A portrait and a personal note on white." },
  { href: "/", name: "Encyclopedia, Axiom-style", font: "Charter + sans", note: "Big serif hero, contents rail, facts card, hairline rows." },
  { href: "/designs/paper/", name: "Paper", font: "Charter", note: "One column like an academic paper, footnotes as sidenotes, margin figures." },
  { href: "/designs/split/", name: "Split", font: "Source Serif", note: "Fixed identity panel on the left; timeline and project cards on the right." },
  { href: "/designs/broadsheet/", name: "Broadsheet", font: "Charter", note: "Newspaper front page: masthead, headline, three justified columns, classifieds." },
  { href: "/designs/cv/", name: "CV", font: "Source Serif", note: "Portrait, short bio and an animated Lean term." },
];

export default function Designs() {
  return (
    <main className={styles.page}>
      <h1>Layouts</h1>
      <p>Two variations on CV, three short profiles and the original layouts.</p>
      <ol>
        {designs.map((d) => (
          <li key={d.href}>
            <Link href={d.href}>{d.name}</Link>
            <span className={styles.font}>{d.font}</span>
            <p>{d.note}</p>
          </li>
        ))}
      </ol>
    </main>
  );
}
