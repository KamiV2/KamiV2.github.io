"use client";

import { useEffect, useState } from "react";
import { fetchRepos, type Repo } from "@/lib/github";
import styles from "./page.module.css";

type State = { status: "loading" } | { status: "error" } | { status: "ready"; repos: Repo[] };

export default function Projects() {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    let active = true;
    fetchRepos().then(
      (repos) => active && setState({ status: "ready", repos }),
      () => active && setState({ status: "error" }),
    );
    return () => {
      active = false;
    };
  }, []);

  if (state.status === "loading") return <p>Loading projects...</p>;
  if (state.status === "error") return <p>Unable to load projects from GitHub right now.</p>;

  return state.repos.map((repo) => (
    <div key={repo.id} className={styles.entry}>
      <div className={styles.entryRow}>
        <a href={repo.html_url} target="_blank" rel="noreferrer">
          {repo.name}
        </a>
        <span>{repo.language ?? "N/A"}</span>
      </div>
      <div>{repo.description ?? "No description provided."}</div>
    </div>
  ));
}
