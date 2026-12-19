import { githubUser, hiddenRepos } from "@/content/site";

export type Repo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
};

let request: Promise<Repo[]> | null = null;

/**
 * Public repos for the site owner, minus `hiddenRepos`. The request is shared
 * across callers (and retried after a failure) so switching between the
 * terminal and the simple page doesn't burn GitHub's unauthenticated rate limit.
 */
export function fetchRepos(): Promise<Repo[]> {
  request ??= fetch(`https://api.github.com/users/${githubUser}/repos?per_page=100`)
    .then((res) => {
      if (!res.ok) throw new Error(`GitHub API responded with ${res.status}`);
      return res.json() as Promise<Repo[]>;
    })
    .then((repos) => repos.filter((repo) => !hiddenRepos.includes(repo.name)));
  request.catch(() => {
    request = null;
  });
  return request;
}
