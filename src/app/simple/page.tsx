import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import RichText from "@/components/RichText";
import { about, contacts, thesis, work, type ContactId } from "@/content/site";
import me from "@/assets/me.jpg";
import emailIcon from "@/assets/email.png";
import githubIcon from "@/assets/github.png";
import linkedinIcon from "@/assets/linkedin.png";
import Projects from "./Projects";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Karun's Portfolio (simple)" };

const contactIcons = { email: emailIcon, linkedin: linkedinIcon, github: githubIcon } satisfies Record<ContactId, unknown>;

function Panel({ file, grow = false, children }: { file: string; grow?: boolean; children: ReactNode }) {
  return (
    <section className={grow ? `${styles.panel} ${styles.grow}` : styles.panel}>
      <h2 className={styles.panelTitle}>Home &gt; {file}</h2>
      <div className={styles.panelBody}>{children}</div>
    </section>
  );
}

export default function SimplePage() {
  return (
    <main className={styles.page}>
      <div className={styles.columns}>
        <div className={styles.column}>
          <Panel file="me.jpg">
            <Image className={styles.portrait} src={me} alt="Karun" priority />
          </Panel>
          <Panel file="about.txt" grow>
            {about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Panel>
        </div>

        <div className={styles.column}>
          <Panel file="projects.txt" grow>
            <Projects />
          </Panel>
          <Panel file="thesis.txt" grow>
            {thesis.summary.map((p, i) => (
              <p key={i}>
                <RichText text={p} />
              </p>
            ))}
          </Panel>
        </div>

        <div className={styles.column}>
          <Panel file="work.txt" grow>
            <p>Here&apos;s a quick summary of my work experience.</p>
            {work.map((job, i) => (
              <div key={i} className={styles.entry}>
                <a href={job.companyLink} target="_blank" rel="noreferrer">
                  {job.company}
                </a>
                <div className={styles.entryRow}>
                  <span>{job.title}</span>
                  <span className={styles.muted}>[{job.dates}]</span>
                </div>
                <div className={styles.entryRow}>
                  <span className={styles.entryDescription}>{job.description}</span>
                  <span className={styles.muted}>{job.location}</span>
                </div>
              </div>
            ))}
          </Panel>
          <Panel file="contact-me.txt">
            {contacts.map((c) => (
              <div key={c.id} className={styles.contact}>
                <Image className={styles.contactIcon} src={contactIcons[c.id]} alt="" />
                <p>
                  <RichText text={c.text} />
                </p>
              </div>
            ))}
          </Panel>
        </div>
      </div>
      <Link className={styles.back} href="/">
        Return to interactive version!
      </Link>
    </main>
  );
}
