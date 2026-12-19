# kamiv2.github.io

Source for [kamiv2.github.io](https://kamiv2.github.io): a terminal-style portfolio (`/`) with a
plain version at `/simple`. Built with Next.js as a fully static export.

## Develop

```sh
nvm use          # Node 24 (see .nvmrc)
npm install
npm run dev      # http://localhost:3000
```

`npm run lint`, `npm run typecheck` and `npm run build` (writes the static site to `out/`) are the
same checks CI runs; `npm run preview` serves `out/` locally.

## Editing content

All copy (about, work, thesis, contact links, hidden repos) is in
[`src/content/site.ts`](src/content/site.ts). Projects are fetched live from the GitHub API.

## Layout

```
src/app/              routes: / (terminal) and /simple, root layout, global styles
src/components/       Terminal + its commands, Pager (vim-style viewer), ThemeToggle, RichText
src/content/site.ts   all site content
src/lib/              GitHub fetch, "did you mean" matching
```

## Deployment

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which
lints, type-checks, builds and publishes `out/` to GitHub Pages. Pull requests run the same
checks without deploying.
