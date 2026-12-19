import { githubUser, hiddenRepos } from "@/content/article";

export type Repo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  fork: boolean;
  pushed_at: string;
};

/**
 * Public repos, fetched at build time. Throws on failure so a GitHub outage
 * fails the build (keeping the previous deploy live) instead of publishing an
 * empty table. Set GITHUB_TOKEN to avoid the unauthenticated rate limit.
 */
export async function getRepos(): Promise<Repo[]> {
  const token = process.env.GITHUB_TOKEN;
  const res = await fetch(`https://api.github.com/users/${githubUser}/repos?per_page=100&sort=pushed`, {
    headers: {
      Accept: "application/vnd.github+json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  if (!res.ok) throw new Error(`GitHub API responded with ${res.status}: ${await res.text()}`);
  const repos = (await res.json()) as Repo[];
  return repos.filter((repo) => !repo.fork && !hiddenRepos.includes(repo.name));
}
