# kamiv2.github.io

Source for [kamiv2.github.io](https://kamiv2.github.io): a personal site written as an
encyclopedia article. Built with Next.js as a fully static export.

## Develop

```sh
nvm use          # Node 24 (see .nvmrc)
npm install
npm run dev      # http://localhost:3000
```

`npm run lint`, `npm run typecheck` and `npm run build` (writes the static site to `out/`) are the
same checks CI runs; `npm run preview` serves `out/` locally. The Projects table is fetched from
the GitHub API at build time; set `GITHUB_TOKEN` if you hit the unauthenticated rate limit.

## Editing content

The whole article — lead, infobox, sections, references, categories — is in
[`src/content/article.ts`](src/content/article.ts). Text supports `[links](url)`, `**bold**`,
`*italic*` and `[^id]` footnotes that point at an entry in `references`.

Type is set in Charter from the system (no web fonts): Apple devices ship it, other platforms fall
back to Bitstream Charter, Sitka Text or Cambria.

## Layout

```
src/app/                 page, layout, global styles
src/components/          Infobox, TableOfContents (sticky, highlights the current section), RichText
src/content/article.ts   all content
src/lib/github.ts        build-time repo list
```

## Deployment

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) lints, type-checks and builds on every
pull request and push. Pushes to `main` (and a daily scheduled run, which refreshes the Projects
table) publish `out/` to GitHub Pages.
