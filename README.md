# Karun Ram

[Site.lean](Site.lean) generates the personal homepage, including the HTML, CSS and type animation. It uses the Lean standard library. Install Elan and run these commands from the repository root.

```sh
elan toolchain install "$(cat lean-toolchain)"
lean --run Site.lean
python3 -m http.server 3001 --bind 127.0.0.1 --directory build
```

Open [the local preview](http://127.0.0.1:3001/). Rerun the Lean command after edits and refresh the page.

## Editing the site

Edit the data at the top of [Site.lean](Site.lean). A publication without a URL renders as plain text. `tabTitles` lists the tabs, and each one needs a `panel` or `section` with the same title. Linked PDFs live in `papers/`. The Writing tab lists `posts` and is only built when `SHOW_WRITING=true`. The deploy reads it from the repository variable of that name, so `gh variable set SHOW_WRITING --body true` followed by a redeploy publishes it. Locally, prefix the Lean command with `SHOW_WRITING=true`. The page itself uses a small Lean DSL.

```lean
def papers := web[
  section "Publications" .singleLine for publications using publicationCard
]

def profile := web[columns 12 {
  embed portrait,
  embed identityCard,
  embed content
}]
```

The column width is in rem. The section accepts a list and a function that produces a row for each element. Use `.wrap` for ordinary lists and `.singleLine` for horizontally scrolling titles. Use `embed` to insert an existing Lean expression.

Macros expand to the typed `Web.View` tree. Each `Web.Box` specifies the kinds of children it accepts and the kind it produces. For example, Lean rejects a heading inside a paragraph. The renderer escapes text and attribute values. The theorem `publications_preserved` proves that the publication template produces one row per entry. The theorem `every_tab_opens_a_panel` proves that the tab bar and the panels have the same titles in the same order.

The tabs work without a framework. With scripts disabled every panel is visible under its heading. The “written in Lean” link on the About tab opens a dialog about the site, and falls back to the source on GitHub.

## Background

The background begins with the source of `profile` and the type and term Lean inferred. It then replays parallel reduction rounds. Each round unfolds the remaining view expressions under constructors. Text, attributes and styling stay as data. The build checks definitional equality at each step and stops when an additional round leaves the tree unchanged.

The code wraps inside the viewport with a hanging indent, so no line runs off an edge. Every line and word stays mounted while it is unchanged. A step fades out what left, slides what stayed to its new place, then reveals what is new. With reduced motion, the source stays visible. The generated `reduction.txt` contains the displayed forms. The separate `elaboration.txt` file contains Lean’s detailed `Elab.step` traces for the data, renderer and site declarations.

Source Serif 4 is bundled under the [SIL Open Font License](fonts/OFL.txt). The portrait lives in `src/assets/me.jpg`.

[GitHub Pages](.github/workflows/deploy.yml) builds the site on pull requests and deploys `build/` on pushes to main. The homepage also works at `/designs/cv/`. Earlier Next.js designs remain available locally with `npm run dev`.
