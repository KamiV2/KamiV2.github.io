import type { Metadata } from "next";
import Image from "next/image";
import RichText from "@/components/RichText";
import { contact, externalLinks, infobox, lead, sections, summary, title } from "@/content/article";
import { getRepos } from "@/lib/github";
import portrait from "@/assets/me.jpg";
import { Prose } from "../shared";
import styles from "./paper.module.css";

export const metadata: Metadata = { title: "Paper · Karun Ram", robots: { index: false } };

/** Footnotes become numbered notes in the right margin. */
const sidenote = ({ n, text, key }: { n: number; text: string; key: number }) => (
  <span key={key}>
    <sup className={styles.ref}>{n}</sup>
    <span className={styles.sidenote}>
      <sup>{n}</sup> <RichText text={text} />
    </span>
  </span>
);

export default async function Paper() {
  const repos = await getRepos();
  return (
    <div className={styles.paper}>
      <article className={styles.inner}>
        <header className={styles.header}>
          <h1>{title}</h1>
          <p className={styles.subtitle}>{summary}</p>
        </header>

        <section className={styles.section}>
          <figure className={styles.marginFigure}>
            <Image src={portrait} alt={infobox.image.alt} sizes="260px" />
            <dl>
              {infobox.rows.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>
                    <RichText text={row.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </figure>
          <div className={styles.lead}>
            <Prose body={lead} renderRef={sidenote} />
          </div>
        </section>

        {sections.map((s) => (
          <section key={s.id} className={styles.section}>
            <h2>{s.title}</h2>
            <Prose body={s.body} renderRef={sidenote} />
            {s.id === "projects" && (
              <ul className={styles.projects}>
                {repos.map((r) => (
                  <li key={r.id}>
                    <a href={r.html_url}>{r.name}</a>
                    {r.language && <span className={styles.lang}> ({r.language})</span>}
                    {r.description && <> — {r.description}</>}
                  </li>
                ))}
              </ul>
            )}
            {s.subsections?.map((sub) => (
              <div key={sub.id}>
                <h3>{sub.title}</h3>
                <Prose body={sub.body} renderRef={sidenote} />
              </div>
            ))}
          </section>
        ))}

        <section className={styles.section}>
          <h2>Correspondence</h2>
          <p>
            {externalLinks.map((l, i) => (
              <span key={l.label}>
                {i > 0 && " · "}
                <a href={l.href}>{l.label}</a>
              </span>
            ))}
          </p>
          <p className={styles.colophon}>
            Set in Charter. <a href={contact.github}>Source on GitHub.</a>
          </p>
        </section>
      </article>
    </div>
  );
}
