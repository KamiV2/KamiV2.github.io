import Arrow from "@/components/Arrow";
import Infobox from "@/components/Infobox";
import LinkRows from "@/components/LinkRows";
import RichText from "@/components/RichText";
import SiteHeader from "@/components/SiteHeader";
import TableOfContents, { type TocItem } from "@/components/TableOfContents";
import {
  categories,
  contact,
  externalLinks,
  lead,
  navSections,
  projectsSectionId,
  references,
  repoUrl,
  sections,
  summary,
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

const monthYear = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

function Paragraphs({ body }: { body: string[] }) {
  return body.map((p, i) => (
    <p key={i}>
      <RichText text={p} />
    </p>
  ));
}

function ArticleSection({ section, repos }: { section: Section; repos: Repo[] }) {
  return (
    <section className={styles.section}>
      <h2 id={section.id}>{section.title}</h2>
      <Paragraphs body={section.body} />
      {section.id === projectsSectionId && (
        <LinkRows
          rows={repos.map((repo) => ({
            key: repo.id,
            title: repo.name,
            href: repo.html_url,
            meta: [monthYear(repo.pushed_at), ...(repo.language ? [repo.language] : [])],
            description: repo.description,
          }))}
        />
      )}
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
  const nav = sections.filter((s) => navSections.includes(s.id)).map(({ id, title }) => ({ id, title }));

  return (
    <>
      <SiteHeader name={title} items={nav} />

      <main id="top">
        <section className={styles.hero}>
          <p className={styles.eyebrow}>From KamiV2, the personal encyclopedia</p>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.summary}>{summary}</p>
          <div className={styles.actions}>
            <a className={styles.primary} href={contact.email}>
              Get in touch <Arrow diagonal />
            </a>
            <a className={styles.secondary} href={contact.github} rel="noreferrer">
              GitHub <Arrow diagonal />
            </a>
          </div>
        </section>

        <div className={styles.layout}>
          <aside className={styles.sidebar}>
            <TableOfContents items={toc} />
          </aside>

          <div className={styles.facts}>
            <Infobox />
          </div>

          <article className={styles.article}>
            <div className={styles.lead}>
              <Paragraphs body={lead} />
            </div>

            <details className={styles.inlineToc}>
              <summary>Contents</summary>
              <TableOfContents items={toc} heading={false} />
            </details>

            {sections.map((section) => (
              <ArticleSection key={section.id} section={section} repos={repos} />
            ))}

            <section className={styles.section}>
              <h2 id="references">References</h2>
              <ol className={styles.references}>
                {references.map((ref) => (
                  <li key={ref.id} id={`cite-note-${ref.id}`}>
                    <RichText text={ref.text} />
                  </li>
                ))}
              </ol>
            </section>

            <section className={styles.section}>
              <h2 id="external-links">External links</h2>
              <LinkRows
                rows={externalLinks.map((link) => ({
                  key: link.label,
                  title: link.label,
                  href: link.href,
                  meta: [link.detail],
                }))}
              />
            </section>

            <div className={styles.categories}>
              <span>Categories</span>
              <ul>
                {categories.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <p>
            © {new Date().getUTCFullYear()} {title} · Last edited {editedOn}
          </p>
          <ul>
            <li>
              <a href={repoUrl}>Source</a>
            </li>
            <li>
              <a href={`${repoUrl}/commits/main`}>History</a>
            </li>
            <li>
              <a href={contact.email}>Email</a>
            </li>
            <li>
              <a href={contact.github}>GitHub</a>
            </li>
            <li>
              <a href={contact.linkedin}>LinkedIn</a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}
