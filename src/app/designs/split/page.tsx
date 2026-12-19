import type { Metadata } from "next";
import Image from "next/image";
import RichText, { noRefs } from "@/components/RichText";
import { education, externalLinks, lead, positions, summary, title } from "@/content/article";
import { getRepos } from "@/lib/github";
import portrait from "@/assets/me.jpg";
import { Prose, monthYear, section } from "../shared";
import { sourceSerif } from "../fonts";
import styles from "./split.module.css";

export const metadata: Metadata = { title: "Split · Karun Ram", robots: { index: false } };

const chapters = [
  { id: "about", title: "About" },
  { id: "experience", title: "Experience" },
  { id: "research", title: "Research" },
  { id: "projects", title: "Projects" },
];

export default async function Split() {
  const repos = await getRepos();
  return (
    <div className={`${styles.split} ${sourceSerif.className}`}>
      <aside className={styles.panel}>
        <div>
          <Image className={styles.photo} src={portrait} alt="Karun Ram" sizes="112px" priority />
          <h1 className={styles.name}>{title}</h1>
          <p className={styles.summary}>{summary}</p>
          <nav className={styles.nav}>
            <ol>
              {chapters.map((c, i) => (
                <li key={c.id}>
                  <a href={`#${c.id}`}>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {c.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
        <ul className={styles.links}>
          {externalLinks.map((l) => (
            <li key={l.label}>
              <a href={l.href}>{l.label} ↗</a>
            </li>
          ))}
        </ul>
      </aside>

      <main className={styles.main}>
        <section id="about" className={styles.chapter}>
          <h2>
            <span>01</span>About
          </h2>
          <div className={styles.lead}>
            <Prose body={lead} renderRef={noRefs} />
          </div>
          <Prose body={[...section("early-life").body, ...section("personal-life").body]} renderRef={noRefs} />
        </section>

        <section id="experience" className={styles.chapter}>
          <h2>
            <span>02</span>Experience
          </h2>
          <ol className={styles.timeline}>
            {positions.map((p) => (
              <li key={p.role + p.dates}>
                <span className={styles.when}>{p.dates}</span>
                <div>
                  <h3>
                    {p.role}, <a href={p.url}>{p.org}</a>
                  </h3>
                  <p>
                    {p.note} · <span className={styles.place}>{p.place}</span>
                  </p>
                </div>
              </li>
            ))}
            <li>
              <span className={styles.when}>Class of {education.year}</span>
              <div>
                <h3>
                  <a href={education.url}>{education.school}</a>
                </h3>
                <p>{education.detail}</p>
                <p className={styles.place}>{education.honors}</p>
              </div>
            </li>
          </ol>
        </section>

        <section id="research" className={styles.chapter}>
          <h2>
            <span>03</span>Research
          </h2>
          <Prose body={section("senior-thesis").body.slice(0, 2)} renderRef={noRefs} />
          <blockquote className={styles.pull}>
            <RichText text={section("recognition").body[0]} />
          </blockquote>
        </section>

        <section id="projects" className={styles.chapter}>
          <h2>
            <span>04</span>Projects
          </h2>
          <div className={styles.cards}>
            {repos.map((r) => (
              <a key={r.id} className={styles.card} href={r.html_url}>
                <span className={styles.cardMeta}>
                  {r.language ?? "—"} · {monthYear(r.pushed_at)}
                </span>
                <span className={styles.cardTitle}>{r.name}</span>
                {r.description && <span className={styles.cardDesc}>{r.description}</span>}
              </a>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
