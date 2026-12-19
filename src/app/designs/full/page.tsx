import type { Metadata } from "next";
import { noRefs } from "@/components/RichText";
import { education, externalLinks, positions, title } from "@/content/article";
import { getRepos } from "@/lib/github";
import { Prose, section } from "../shared";
import { sourceSerif } from "../fonts";
import styles from "../cv/cv.module.css";

export const metadata: Metadata = {
  title,
  description: "Karun Ram is Head of Engineering at Axiom Math in Palo Alto.",
  robots: { index: false },
};

const current = positions[0];

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className={styles.block}>
      <h2>{label}</h2>
      <div>{children}</div>
    </section>
  );
}

export default async function CV() {
  const repos = await getRepos();
  return (
    <div className={`${styles.cv} ${sourceSerif.className}`}>
      <main className={styles.inner}>
        <header className={styles.header}>
          <h1>{title}</h1>
          <p>{current.role} at {current.org} · {current.place}</p>
          <ul>
            {externalLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </header>

        <Block label="About">
          <p>
            Karun Ram leads a team of 25+ engineers at <a href={current.url}>{current.org}</a> working
            on model training, infrastructure, and agent research. He previously worked on
            high-frequency trading at Optiver and studied distributed computing and
            verification at Dartmouth.
          </p>
        </Block>

        <Block label="Experience">
          {positions.map((p) => (
            <div key={p.role + p.dates} className={styles.entry}>
              <div className={styles.entryHead}>
                <h3>
                  {p.role}, <a href={p.url}>{p.org}</a>
                </h3>
                <span className={styles.date}>{p.dates}</span>
              </div>
              <p>
                {p.note} · <span className={styles.muted}>{p.place}</span>
              </p>
            </div>
          ))}
        </Block>

        <Block label="Education">
          <div className={styles.entry}>
            <div className={styles.entryHead}>
              <h3>
                <a href={education.url}>{education.school}</a>
              </h3>
              <span className={styles.date}>2021 – {education.year}</span>
            </div>
            <p>{education.detail}</p>
            <p>Salutatorian, Class of 2025. High honors for his senior thesis.</p>
            <p className={styles.muted}>Dartmouth Quant Club · Dartmouth Tech Consulting Group</p>
          </div>
          <div className={styles.entry}>
            <div className={styles.entryHead}><h3>Teaching Assistant</h3></div>
            <p>Discrete Mathematics, Algorithms, and Randomized Algorithms</p>
            <p className={styles.muted}>Cormen Undergraduate Teaching Award, 2025</p>
          </div>
        </Block>

        <Block label="Research">
          <Prose body={section("senior-thesis").body.slice(0, 1)} renderRef={noRefs} />
        </Block>

        <Block label="Honors">
          <p>Neukom Institute Prize for Outstanding Research, second place (2025)</p>
          <p>Francis L. Town Scientific Prize in Computer Science (2023)</p>
          <p>Lovelace Scholar</p>
        </Block>

        <Block label="Projects">
          {repos.map((r) => (
            <div key={r.id} className={styles.entry}>
              <div className={styles.entryHead}>
                <h3>
                  <a href={r.html_url}>{r.name}</a>
                </h3>
                <span className={styles.date}>{r.language ?? ""}</span>
              </div>
              {r.description && <p className={styles.muted}>{r.description}</p>}
            </div>
          ))}
        </Block>

        <Block label="Otherwise">
          <Prose body={section("personal-life").body} renderRef={noRefs} />
        </Block>
      </main>
    </div>
  );
}
