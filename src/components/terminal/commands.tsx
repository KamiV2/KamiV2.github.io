import Link from "next/link";
import type { ReactNode } from "react";
import { about, contacts, thesis, work, githubUser } from "@/content/site";
import { fetchRepos } from "@/lib/github";
import RichText from "@/components/RichText";
import type { PagerDocument } from "@/components/Pager";
import styles from "./Terminal.module.css";

/** What a command asks the terminal to do. */
export type CommandResult =
  | { type: "print"; output: ReactNode }
  | { type: "open"; document: PagerDocument }
  | { type: "navigate"; href: string }
  | { type: "clear" };

type Command = {
  name: string;
  description: string;
  run: () => CommandResult | Promise<CommandResult>;
};

const print = (output: ReactNode): CommandResult => ({ type: "print", output });
const open = (file: string, lines: string[]): CommandResult => ({
  type: "open",
  document: { title: `Home > ${file}`, lines },
});

export const welcome = (
  <>
    Welcome! Type <b>&apos;help&apos;</b> for a list of commands, or click <Link href="/simple">here</Link> for a less
    interactive version of this site.
  </>
);

function workLines(): string[] {
  return [
    "**Here's a brief overview of my work experience.**",
    "",
    ...work.flatMap((job) => [
      `${job.title} @ [${job.company}](${job.companyLink})`,
      `|  [${job.dates}]`,
      `|  *${job.location}*`,
      `|  ${job.description}`,
      "",
    ]),
  ].slice(0, -1);
}

function thesisLines(): string[] {
  const [first, ...rest] = thesis.abstract;
  return [
    thesis.flavor,
    `Title: *${thesis.title}* ([Link](${thesis.link}))`,
    `Advisor: [${thesis.advisor}](${thesis.advisorLink})`,
    `Abstract: ${first}`,
    ...rest,
  ];
}

async function projectLines(): Promise<string[]> {
  try {
    const repos = await fetchRepos();
    return [
      `Projects are fetched **live** from my [GitHub](https://github.com/${githubUser}) account.`,
      "",
      ...repos.flatMap((repo) => [
        `[${repo.name}](${repo.html_url})`,
        repo.description ?? "No description available",
        `Language: ${repo.language ?? "Unknown language"}`,
        "",
      ]),
    ].slice(0, -1);
  } catch (error) {
    console.error("Error fetching repositories:", error);
    return ["Unable to fetch projects from GitHub right now. Please try again later."];
  }
}

export const commands: Command[] = [
  { name: "help", description: "displays list of available commands", run: () => print(<HelpList />) },
  { name: "welcome", description: "displays the welcome message", run: () => print(welcome) },
  { name: "about", description: "displays information about me", run: () => open("about.txt", about) },
  { name: "work", description: "displays information about my work experience", run: () => open("work.txt", workLines()) },
  { name: "thesis", description: "displays information about my thesis", run: () => open("thesis.txt", thesisLines()) },
  {
    name: "projects",
    description: "displays information about my projects",
    run: async () => open("projects.txt", await projectLines()),
  },
  {
    name: "contact",
    description: "displays ways to get in touch with me",
    run: () =>
      print(
        <>
          Here are a few ways to get in touch with me or see what I&apos;m up to:
          <ul className={styles.dashList}>
            {contacts.map((c) => (
              <li key={c.id}>
                <RichText text={c.text} />
              </li>
            ))}
          </ul>
        </>,
      ),
  },
  { name: "simplify", description: "switches to a simpler version of this site", run: () => ({ type: "navigate", href: "/simple" }) },
  { name: "clear", description: "clears the terminal screen", run: () => ({ type: "clear" }) },
];

function HelpList() {
  return (
    <ul className={styles.dashList}>
      {commands.map((c) => (
        <li key={c.name}>
          <b>{c.name}</b>: {c.description}
        </li>
      ))}
    </ul>
  );
}
