import type { Metadata } from "next";
import Image from "next/image";
import RichText, { noRefs } from "@/components/RichText";
import { externalLinks, infobox, lead, references, summary } from "@/content/article";
import { getRepos } from "@/lib/github";
import portrait from "@/assets/me.jpg";
import { Prose, section, today } from "../shared";
import styles from "./broadsheet.module.css";

export const metadata: Metadata = { title: "Broadsheet · Karun Ram", robots: { index: false } };

const stories = ["early-life", "education", "early-career", "dartmouth-research", "optiver", "axiom", "senior-thesis", "recognition", "personal-life"];

export default async function Broadsheet() {
  const repos = await getRepos();
  return (
    <div className={styles.paper}>
      <div className={styles.inner}>
        <header className={styles.masthead}>
          <p className={styles.ears}>
            <span>Est. 2023</span>
            <span>Personal edition</span>
          </p>
          <h1 className={styles.flag}>The KamiV2 Review</h1>
          <p className={styles.dateline}>
            <span>Palo Alto, California</span>
            <span>{today()}</span>
            <span>Free</span>
          </p>
        </header>

        <h2 className={styles.headline}>
          Dartmouth graduate who machine-verified a concurrent union-find now leads engineering at Axiom Math
        </h2>
        <p className={styles.deck}>{summary}</p>
        <p className={styles.byline}>By the editors</p>

        <div className={styles.grid}>
          <div className={styles.columns}>
            <figure className={styles.figure}>
              <Image src={portrait} alt={infobox.image.alt} sizes="300px" priority />
              <figcaption>Karun Ram, Head of Engineering at Axiom Math.</figcaption>
            </figure>
            <div className={styles.lede}>
              <Prose body={lead} renderRef={noRefs} />
            </div>
            {stories.map((id) => {
              const s = section(id);
              return (
                <div key={id}>
                  <h3>{s.title}</h3>
                  <Prose body={s.body} renderRef={noRefs} />
                </div>
              );
            })}
          </div>

          <aside className={styles.sidebar}>
            <h3>At a glance</h3>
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
            <h3>Sources</h3>
            <ol className={styles.sources}>
              {references.map((r) => (
                <li key={r.id}>
                  <RichText text={r.text} />
                </li>
              ))}
            </ol>
            <h3>Write to us</h3>
            <ul className={styles.letters}>
              {externalLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <section className={styles.classifieds}>
          <h3>Projects · Classifieds</h3>
          <div>
            {repos.map((r) => (
              <a key={r.id} href={r.html_url} className={styles.ad}>
                <strong>{r.name}</strong>
                {r.description && <span>{r.description}</span>}
                {r.language && <em>{r.language}</em>}
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
