import Infobox from "@/components/Infobox";
import RichText from "@/components/RichText";
import TableOfContents, { type TocItem } from "@/components/TableOfContents";
import {
  categories,
  externalLinks,
  lead,
  projectsSectionId,
  references,
  repoUrl,
  sections,
  title,
  type Section,
} from "@/content/article";
import { getRepos, type Repo } from "@/lib/github";
import styles from "./page.module.css";

const appendixSections: Section[] = [
  { id: "references", title: "References", body: [] },
  { id: "external-links", title: "External links", body: [] },
];

function tocItems(): TocItem[] {
  return [...sections, ...appendixSections].map((section, i) => ({
    id: section.id,
    title: section.title,
    number: String(i + 1),
    children: section.subsections?.map((sub, j) => ({
      id: sub.id,
      title: sub.title,
      number: `${i + 1}.${j + 1}`,
    })),
  }));
}

function Paragraphs({ body }: { body: string[] }) {
  return body.map((p, i) => (
    <p key={i}>
      <RichText text={p} />
    </p>
  ));
}

function ProjectsTable({ repos }: { repos: Repo[] }) {
  return (
    <table className={styles.wikitable}>
      <thead>
        <tr>
          <th scope="col">Repository</th>
          <th scope="col">Language</th>
          <th scope="col">Description</th>
        </tr>
      </thead>
      <tbody>
        {repos.map((repo) => (
          <tr key={repo.id}>
            <td>
              <a href={repo.html_url} className="external" rel="noreferrer">
                {repo.name}
              </a>
            </td>
            <td>{repo.language ?? "—"}</td>
            <td>{repo.description ?? "—"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function ArticleSection({ section, repos }: { section: Section; repos: Repo[] }) {
  return (
    <section>
      <h2 id={section.id}>{section.title}</h2>
      <Paragraphs body={section.body} />
      {section.id === projectsSectionId && <ProjectsTable repos={repos} />}
      {section.subsections?.map((sub) => (
        <section key={sub.id}>
          <h3 id={sub.id}>{sub.title}</h3>
          <Paragraphs body={sub.body} />
        </section>
      ))}
    </section>
  );
}

const editedOn = new Date().toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export default async function Page() {
  const repos = await getRepos();
  const toc = tocItems();

  return (
    <div className={styles.page} id="top">
      <header className={styles.header}>
        <a href="#top" className={styles.wordmark}>
          <span className={styles.wordmarkName}>KamiV2</span>
          <span className={styles.wordmarkTagline}>The personal encyclopedia</span>
        </a>
      </header>

      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <TableOfContents items={toc} />
        </aside>

        <main className={styles.main}>
          <h1 className={styles.title}>{title}</h1>
          <nav className={styles.tabs} aria-label="Page tools">
            <ul>
              <li className={styles.selected}>Article</li>
              <li>
                <a href="mailto:karun.ram.25@dartmouth.edu">Talk</a>
              </li>
            </ul>
            <ul>
              <li className={styles.selected}>Read</li>
              <li>
                <a href={repoUrl}>View source</a>
              </li>
              <li>
                <a href={`${repoUrl}/commits/main`}>View history</a>
              </li>
            </ul>
          </nav>

          <article className={styles.content}>
            <p className={styles.tagline}>From KamiV2, the personal encyclopedia</p>
            <Infobox />
            <Paragraphs body={lead} />

            <details className={styles.inlineToc}>
              <summary>Contents</summary>
              <TableOfContents items={toc} />
            </details>

            {sections.map((section) => (
              <ArticleSection key={section.id} section={section} repos={repos} />
            ))}

            <section>
              <h2 id="references">References</h2>
              <ol className={styles.references}>
                {references.map((ref) => (
                  <li key={ref.id} id={`cite-note-${ref.id}`}>
                    <RichText text={ref.text} />
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <h2 id="external-links">External links</h2>
              <ul>
                {externalLinks.map((link, i) => (
                  <li key={i}>
                    <RichText text={link} />
                  </li>
                ))}
              </ul>
            </section>

            <div className={styles.categories}>
              <span>Categories:</span>
              <ul>
                {categories.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </article>

          <footer className={styles.footer}>
            <p>This page was last edited on {editedOn}.</p>
            <p>
              Built with Next.js and published from <a href={repoUrl}>GitHub</a>.
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}
