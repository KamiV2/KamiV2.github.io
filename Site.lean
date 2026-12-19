-- Run from the repository root with: lean --run Site.lean
import Lean

-- Save Lean's unabridged elaboration trace separately from the visual reduction.
open Lean Elab Command in
elab "record_site " id:ident "{" cmds:command* "}" : command => do
  let fm ← getFileMap
  let mut logs := #[]
  for cmd in cmds do
    let old := (← get).messages
    modify fun s => {s with messages := {}}
    try
      withScope (fun s => { s with opts := (s.opts.setBool `Elab.async false).setBool `trace.Elab.step true }) do
        elabCommand cmd
      let line := (fm.toPosition (cmd.raw.getPos?.getD 0)).line
      let mut parts := #[]
      for msg in (← get).messages.toList do
        if msg.isTrace then
          parts := parts.push (← msg.data.toString)
      let raw := Syntax.mkStrLit (String.intercalate "\n" parts.toList)
      logs := logs.push (← `(($(Syntax.mkNumLit (toString line)), $raw)))
    finally
      modify fun s => {s with messages := s.messages.toList.foldl (fun acc m => if m.isTrace then acc else acc.add m) old}
  elabCommand (← `(def $id : List (Nat × String) := [$logs,*]))

-- Read at elaboration time, so the theorems below check the page being built.
-- Set the repository variable SHOW_WRITING to "true" to publish the Writing tab.
open Lean in
elab "env_flag " key:str : term => do
  return toExpr ((← IO.getEnv key.getString) == some "true")

def showWriting : Bool := env_flag "SHOW_WRITING"

structure Post where
  title : String
  url : String
  byline : String

structure Publication where
  title : String
  note : String
  credit : Option String := none
  url : Option String := none

record_site dataLog {
def publications : List Publication := [
  { title := "Strong Linearizability and Machine-Verification of Concurrent Union-Find"
    note := "To appear at SPAA 2027"
    credit := some "With Siddhartha Jayanti and Evan D. Lucca" },
  { title := "AXLE: A Cloud Infrastructure for Lean 4 Theorem Proving Utilities"
    note := "Best Paper at ICML 2026, AI4Math Workshop"
    credit := some "With Jimmy Xin, Alex Schneidman, Chris Cummins, Srihari Ganesh and Jannis Limperg"
    url := some "https://arxiv.org/abs/2606.26442" },
  { title := "Machine Verification of Correctness for a Concurrent Union-Find Object"
    note := "Senior thesis"
    credit := some "Advised by Siddhartha Jayanti"
    url := some "https://digitalcommons.dartmouth.edu/cs_senior_theses/53/" }
]

def posts : List Post := [
  { title := "Placeholder post"
    url := "https://example.com/"
    byline := "December 2026" }
]

def contacts := [
  ("GitHub", "https://github.com/KamiV2"),
  ("LinkedIn", "https://www.linkedin.com/in/karun-ram/"),
  ("Email", "mailto:karun.ram03@gmail.com")
]

-- The tab bar. A theorem below checks that each title names a panel.
def tabTitles := ["About", "Publications", "Projects"] ++
  (if showWriting then ["Writing"] else []) ++ ["Contact"]

def escape (s : String) : String :=
  (((s.replace "&" "&amp;").replace "<" "&lt;").replace ">" "&gt;").replace "\"" "&quot;"

}

namespace Web

inductive Kind where
  | inlineText | block | item

-- The two indices describe the permitted children and the resulting element.
inductive Box : Kind → Kind → Type where
  | header : Box .block .block
  | stack : Box .block .block
  | heading : Box .inlineText .block
  | paragraph : Box .inlineText .block
  | navigation : Box .inlineText .block
  | caption : Box .inlineText .inlineText
  | row : Box .inlineText .item
  | credit : Box .inlineText .block
  | subheading : Box .inlineText .block
  | dialog : Box .block .block

inductive Flow where
  | singleLine | wrap

inductive View : Kind → Type where
  | text (value : String) : View .inlineText
  | anchor (label url : String) : View .inlineText
  | code (value : String) : View .inlineText
  | tab (title : String) : View .inlineText
  | photo (src alt : String) : View .block
  | empty : View k
  | append (left right : View k) : View k
  | group (tag : Box child parent) (body : View child) : View parent
  | columns (width : Nat) (portrait head body : View .block) : View .block
  | panel (title : String) (body : View .block) : View .block
  | collection (flow : Flow) (rows : View .item) : View .block

record_site rendererLog {
def children (xs : List (View k)) : View k := xs.foldr .append .empty

def View.box (tag : Box i j) (xs : List (View i)) := View.group tag (children xs)

-- Counting rows is independent of their HTML representation.
def View.rowCount : View .item → Nat
  | .empty => 0
  | .append a b => a.rowCount + b.rowCount
  | .group .row _ => 1

-- The titles in the tab bar, and the titles of the panels, in page order.
def View.tabs : View k → List String
  | .tab title => [title]
  | .append a b => a.tabs ++ b.tabs
  | .group _ body => body.tabs
  | .columns _ a b c => a.tabs ++ b.tabs ++ c.tabs
  | .panel _ body => body.tabs
  | _ => []

def View.panels : View k → List String
  | .panel title body => title :: body.panels
  | .append a b => a.panels ++ b.panels
  | .group _ body => body.panels
  | .columns _ a b c => a.panels ++ b.panels ++ c.panels
  | _ => []

def Box.tag : Box i j → String
  | .header => "header"
  | .stack => "div"
  | .heading => "h1"
  | .paragraph => "p"
  | .navigation => "nav"
  | .caption => "small"
  | .row => "li"
  | .credit => "footer"
  | .subheading => "h2"
  | .dialog => "dialog"

def Box.attrs : Box i j → String
  | .navigation => " role=\"tablist\" aria-label=\"Sections\""
  | .dialog => " id=\"colophon\" aria-labelledby=\"colophon-title\""
  | .subheading => " id=\"colophon-title\""
  | _ => ""

-- A tab and its panel find each other through this id.
def slug (title : String) : String := escape title.toLower

def render : View k → String
  | .text s => escape s
  | .anchor label url => s!"<a href=\"{escape url}\">{escape label}</a>"
  | .code s => s!"<code>{escape s}</code>"
  | .tab title =>
    s!"<a role=\"tab\" id=\"tab-{slug title}\" href=\"#{slug title}\" aria-controls=\"{slug title}\">{escape title}</a>"
  | .photo src alt => s!"<img src=\"{escape src}\" alt=\"{escape alt}\" width=\"192\" height=\"288\">"
  | .empty => ""
  | .append a b => render a ++ render b
  | .group tag body =>
    let close := if tag.tag == "dialog"
      then "<form method=\"dialog\"><button aria-label=\"Close\">×</button></form>" else ""
    s!"<{tag.tag}{tag.attrs}>" ++ close ++ render body ++ s!"</{tag.tag}>"
  | .columns width portrait head body =>
    s!"<article style=\"--portrait:{width}rem\">" ++ render portrait ++ render head ++
      render body ++ "</article>"
  | .panel title body =>
    s!"<section role=\"tabpanel\" id=\"{slug title}\" aria-labelledby=\"tab-{slug title}\">" ++
      s!"<h2>{escape title}</h2>" ++ render body ++ "</section>"
  | .collection flow rows =>
    let cls := match flow with | .singleLine => "single-line" | .wrap => "wrap"
    s!"<ul class=\"{cls}\">" ++ render rows ++ "</ul>"

-- Each item template must return a row. Its input type comes from the data.
def collect (flow : Flow) (xs : List α) (template : α → View .item) :=
  View.collection flow (children (xs.map template))

}

declare_syntax_cat web
syntax "text " term:max : web
syntax "link " term:max term:max : web
syntax "image " term:max term:max : web
syntax "embed " term:max : web
syntax "code " term:max : web
syntax "tab " term:max : web
syntax "panel " str "{" web,* "}" : web
syntax ident "{" web,* "}" : web
syntax "columns " num "{" web "," web "," web "}" : web
syntax "section " str term:max " for " term:max " using " term:max : web
syntax "web[" web "]" : term

macro_rules
  | `(web[text $s]) => `(View.text $s)
  | `(web[link $label $url]) => `(View.anchor $label $url)
  | `(web[image $url $alt]) => `(View.photo $url $alt)
  | `(web[embed $v]) => `($v)
  | `(web[code $s]) => `(View.code $s)
  | `(web[tab $s]) => `(View.tab $s)
  | `(web[panel $h { $children,* }]) => `(View.panel $h (children [ $[web[$children]],* ]))
  | `(web[$tag:ident { $children,* }]) => do
    let name := Lean.mkIdentFrom tag (``Box ++ tag.getId)
    `(View.box $name [ $[web[$children]],* ])
  | `(web[columns $w { $a, $b, $c }]) => `(View.columns $w web[$a] web[$b] web[$c])
  | `(web[section $h $flow for $xs using $f]) => `(View.panel $h (collect $flow $xs $f))

end Web

open Web

record_site profileLog {
def portrait := web[image "/me.jpg" "Karun Ram"]

def tabLinks := tabTitles.map fun title =>
  web[tab title]

def identityCard := web[header {
  heading { text "Karun Ram" },
  embed (View.box .navigation tabLinks)
}]

def about := web[panel "About" {
  paragraph {
    text "I work at ",
    link "Axiom Math" "https://axiommath.ai/",
    text " as the Head of Engineering, where I lead teams working on training models for theorem-proving, building agent-scale infrastructure, and designing the tools that enable agents to interact with Lean efficiently."
  },
  paragraph {
    text "I previously worked at ",
    link "Optiver" "https://www.optiver.com/",
    text " as a quant researcher on their HFT desk, and before that I spent four lovely years at Dartmouth studying math and computer science."
  },
  paragraph {
    text "I enjoy learning about new things! Recently, I’ve been excited about the interplay between AI, formal methods, and real-world systems."
  },
  paragraph {
    text "Also, this site was ",
    link "written in Lean" "https://github.com/KamiV2/KamiV2.github.io/blob/main/Site.lean",
    text "."
  }
}]

def publicationCard (p : Publication) :=
  let title := match p.url with
    | some url => web[link p.title url]
    | none => web[text p.title]
  let credit := match p.credit with
    | some line => [web[caption { text line }]]
    | none => []
  View.box .row ([title] ++ credit ++ [web[caption { text p.note }]])

theorem publications_preserved (xs : List Publication) :
    (children (xs.map publicationCard)).rowCount = xs.length := by
  induction xs with
  | nil => simp [children, View.rowCount]
  | cons p ps ih =>
    simp only [List.map_cons, List.length_cons, children, List.foldr_cons, View.rowCount]
    rw [show (publicationCard p).rowCount = 1 by
      simp [publicationCard, View.box, children, View.rowCount]]
    exact (Nat.add_comm _ _).trans (congrArg (· + 1) ih)

def papers := web[
  section "Publications" .singleLine for publications using publicationCard
]

def vertexCover := web[row {
  link "Beating the 2-approximation algorithm" "/papers/vertex-cover-random-graphs.pdf",
  text " for vertex cover on random graphs.",
  caption { text "With Connor Zhang" }
}]

def euler := web[row {
  text "A collection of ",
  link "Project Euler" "https://github.com/cpratim/Project-Euler",
  text " problems and solutions.",
  caption {
    text "With ",
    link "Pratim Chowdhary" "https://github.com/cpratim",
    text ", ",
    link "Alice Chen" "https://github.com/azycn",
    text " and ",
    link "Jason Guo" "https://github.com/echefcy"
  }
}]

def seaweed := web[row {
  link "Seaweed Braid" "https://github.com/KamiV2/seaweed-braid",
  text ", a puzzle game designed around the ",
  link "seaweed braid monoid" "https://link.springer.com/article/10.1007/s00453-013-9830-z",
  text ".",
  caption { text "With Hsien-Chih Chang" }
}]

def formalizations := web[row {
  text "Lean formalizations of ",
  link "CFSG" "https://cfsg.axiommath.ai/",
  text ", ",
  link "Stacks" "https://stacks.axiommath.ai/",
  text ", ",
  link "OpenSSL" "https://openssl.axiommath.ai/",
  text ", and ",
  link "more" "https://axiommath.ai/formalizations/",
  text ".",
  caption { text "With the Axiom team" }
}]

def work := View.panel "Projects"
  (View.collection .wrap (children [vertexCover, euler, seaweed, formalizations]))

def postCard (p : Post) :=
  web[row { link p.title p.url, caption { text p.byline } }]

def writing : View .block :=
  if showWriting then web[section "Writing" .wrap for posts using postCard] else .empty

def contactCard (c : String × String) :=
  web[row { link c.1 c.2 }]

def reach := web[
  section "Contact" .wrap for contacts using contactCard
]

def content := web[stack {
  embed about,
  embed papers,
  embed work,
  embed writing,
  embed reach
}]

def profile := web[columns 12 {
  embed portrait,
  embed identityCard,
  embed content
}]

-- The tab bar and the panels are written separately. They must agree.
theorem every_tab_opens_a_panel : profile.tabs = profile.panels := by decide

}

def colophon := web[dialog {
  subheading { text "Written in Lean" },
  paragraph {
    text "This page is implemented in a small custom Lean DSL. The background of the site is an animation of this page’s code being elaborated. I am very optimistic about Lean’s utility as a programming language, and this is just one simple use-case!"
  },
  paragraph {
    link "Source" "https://github.com/KamiV2/KamiV2.github.io"
  }
}]

def records := dataLog ++ Web.rendererLog ++ profileLog

#guard render web[text "<Lean> & HTML"] == "&lt;Lean&gt; &amp; HTML"

namespace Replay
open Lean Meta

-- One parallel reduction round. Under a constructor, only descend into
-- View-valued fields. Strings, URLs, layout parameters and tags are data.
partial def step (e : Expr) : MetaM Expr := do
  let e := e.consumeMData
  let head := e.getAppFn
  let args := e.getAppArgs
  if let some name := head.constName? then
    if (← getEnv).isConstructor name then
      let mut out := head
      for a in args do
        if (← inferType a).isAppOf ``View then
          out := mkApp out (← step a)
        else if (← inferType a).isConstOf ``String then
          out := mkApp out (← whnf a)
        else
          out := mkApp out a
      return out
    if name.getRoot == `Web || name.isAtomic then
      if let some rhs ← unfoldDefinition? e true then return rhs.headBeta
  -- Reduce pattern matches and list folds to expose the next View node.
  let next ← whnf e
  if next == e then throwError "Stuck reducing view: {e}"
  return next

def rounds (root : Expr) : MetaM (Array Expr) := withTransparency .all do
  let mut e := root
  let mut result := #[root]
  repeat
    let next ← step e
    if next == e then break
    unless ← isDefEq e next do throwError "Reduction changed the site"
    result := result.push next
    e := next
  return result
end Replay
-- Keep the line anchors stable as each branch of the tree becomes visible.
-- Compact intermediate list operations to one line so they don't displace
-- the rest of the code while Lean reduces the next list cell.
open Lean Meta in
partial def viewLines (e : Expr) (indent : String := "") : MetaM (List String) := do
  let e := e.consumeMData
  let fn := e.getAppFn
  let args := e.getAppArgs
  let oneLine := fun x => do
    let fmt ← Meta.ppExpr x
    return (fmt.pretty 10000).replace "\n" " "
  if fn.isConstOf ``View.append then
    let lhs := args[args.size - 2]!
    let rhs := args.back!
    let left ← viewLines lhs indent
    let right ← viewLines rhs indent
    let last := left.getLast!
    if rhs.isAppOf ``View.empty then
      return left.dropLast ++ [last ++ ".append View.empty"]
    return left.dropLast ++ [last ++ ".append ("] ++ right.dropLast ++ [right.getLast! ++ ")"]
  let nested := if fn.isConstOf ``View.columns then 3
    else if fn.isConstOf ``View.group || fn.isConstOf ``View.collection || fn.isConstOf ``View.panel then 1
    else 0
  if nested == 0 then return [indent ++ "(" ++ (← oneLine e) ++ ")"]
  let first := args.size - nested
  let head ← oneLine (mkAppN fn (args.extract 0 first))
  let mut lines := [indent ++ "(" ++ head]
  for arg in args.extract first args.size do
    let inner ← viewLines arg (indent ++ "  ")
    if inner.length == 1 && nested == 1 then
      lines := [lines.head! ++ " (" ++ (inner.head!.trimAsciiStart.toString) ++ ")"]
    else
      lines := lines ++ [indent ++ "  (" ++ (inner.head!.trimAsciiStart.toString)] ++ inner.tail!
      lines := lines.dropLast ++ [lines.getLast! ++ ")"]
  return lines.dropLast ++ [lines.getLast! ++ ")"]

open Lean in
elab "profileReplay" : term => do
  let some loc ← findDeclarationRanges? ``profile | throwError "Missing profile"
  let src := (← getFileMap).source.splitOn "\n"
  let start := loc.range.pos.line
  let original := (src.drop (start - 1)).take (loc.range.endPos.line + 1 - start)
  let root := mkConst ``profile
  let ty := (← Meta.ppExpr (← Meta.inferType root)).pretty
  let exprs ← Replay.rounds root
  let mut forms := #[original]
  for e in exprs.extract 1 exprs.size do
    let lines ← viewLines e "  "
    let form := s!"def profile : {ty} :=" :: lines
    if forms.back! != form then forms := forms.push form
  let last := exprs.back!
  unless (← Meta.withTransparency .all (Replay.step last)) == last do
    throwError "Expected the fully reduced profile"
  return toExpr forms

def replay : Array (List String) := profileReplay
-- Every line and every word stays mounted for as long as it is unchanged.
-- A step fades out what left, slides what stayed, then reveals what is new.
-- Lines wrap inside the viewport with a hanging indent.
def background :=
  let frames := replay.toList.map (String.intercalate "\n")
  let templates := String.join (frames.map fun frame =>
    "<template>" ++ escape frame ++ "</template>")
  "<div class=\"elaboration\" aria-hidden=\"true\"><div class=\"file\">" ++
    escape (frames.headD "") ++ "</div>" ++ templates ++ "</div>" ++ r#"
<script>
(async () => {
  const root = document.querySelector('.elaboration');
  const file = root.querySelector('.file');
  const frames = [...root.querySelectorAll('template')].map(t => t.content.textContent.split('\n'));
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  const split = text => text.trim().match(/\s+|[()\[\]]+|[^\s()\[\]]+/g) || [];
  // Longest common subsequence, as index pairs.
  const common = (a, b) => {
    const n = a.length, m = b.length;
    const t = Array.from({length: n + 1}, () => new Uint16Array(m + 1));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
      t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
    const pairs = [];
    for (let i = 0, j = 0; i < n && j < m;) {
      if (a[i] === b[j]) pairs.push([i++, j++]);
      else if (t[i + 1][j] >= t[i][j + 1]) i++; else j++;
    }
    return pairs;
  };
  // Fill a line with text. Words listed in keep are reused, the rest are new.
  const fill = (line, text, keep = new Map()) => {
    const fresh = [], words = [], nodes = [];
    split(text).forEach(token => {
      if (!token.trim()) return nodes.push(document.createTextNode(token));
      let word = keep.get(words.length);
      if (!word) {
        word = document.createElement('span');
        word.textContent = token;
        fresh.push(word);
      }
      words.push(word);
      nodes.push(word);
    });
    line.style.setProperty('--i', text.length - text.trimStart().length);
    line.replaceChildren(...nodes);
    line.text = text;
    line.words = words;
    return fresh;
  };
  const create = text => {
    const line = document.createElement('div');
    line.className = 'line';
    return [line, fill(line, text)];
  };
  file.replaceChildren(...frames[0].map(text => create(text)[0]));
  const done = animations => Promise.all(animations.map(a => a.finished));
  await wait(1000);
  for (const next of frames.slice(1)) {
    if (motion.matches) break;
    const old = [...file.children];
    const plan = [], leaving = [], staying = [];
    let i = 0, j = 0;
    for (const [pi, pj] of [...common(old.map(l => l.text), next), [old.length, next.length]]) {
      const gone = old.slice(i, pi), added = next.slice(j, pj);
      added.forEach((text, k) => {
        const line = gone[k];
        if (!line) return plan.push({text});
        const tokens = split(text).filter(token => token.trim());
        const keep = new Map(common(line.words.map(w => w.textContent), tokens)
          .map(([a, b]) => [b, line.words[a]]));
        const kept = new Set(keep.values());
        leaving.push(...line.words.filter(w => !kept.has(w)));
        staying.push(...kept);
        plan.push({line, text, keep});
      });
      leaving.push(...gone.slice(added.length));
      if (pi < old.length) { plan.push({line: old[pi]}); staying.push(old[pi]); }
      i = pi + 1; j = pj + 1;
    }
    if (leaving.length) await done(leaving.map(node => node.animate(
      [{opacity: 1}, {opacity: 0}], {duration: 170, easing: 'ease-in', fill: 'forwards'})));
    const before = new Map(staying.map(node => [node, node.getBoundingClientRect()]));
    const entering = [];
    file.replaceChildren(...plan.map(({line, text, keep}) => {
      if (!line) { const [made, fresh] = create(text); entering.push(...fresh); return made; }
      if (text !== undefined) entering.push(...fill(line, text, keep));
      return line;
    }));
    entering.forEach(word => { word.style.opacity = 0; });
    const edge = innerHeight;
    const slides = [];
    for (const [node, was] of before) {
      const now = node.getBoundingClientRect();
      const dx = was.left - now.left, dy = was.top - now.top;
      if ((!dx && !dy) || (was.top > edge && now.top > edge)) continue;
      slides.push(node.animate(
        [{transform: 'translate(' + dx + 'px,' + dy + 'px)'}, {transform: 'none'}],
        {duration: 300, easing: 'cubic-bezier(.3,.7,.2,1)'}));
    }
    const reveals = entering.map((word, index) => word.animate([
      {clipPath: 'inset(0 100% 0 0)', opacity: 0},
      {clipPath: 'inset(0)', opacity: 1}
    ], {duration: 340, delay: 160 + Math.min(index * 12, 300),
      easing: 'cubic-bezier(.2,.65,.3,1)', fill: 'forwards'}));
    await done([...slides, ...reveals]);
    entering.forEach(word => { word.style.opacity = ''; });
    reveals.forEach(reveal => reveal.cancel());
    await wait(420);
  }
})();
</script>
"#

-- Tabs follow the ARIA pattern. Without the script every panel is visible.
def behavior := r#"
<script>
(() => {
  const list = document.querySelector('[role=tablist]');
  const tabs = [...list.querySelectorAll('[role=tab]')];
  const panel = tab => document.getElementById(tab.getAttribute('aria-controls'));
  const select = tab => tabs.forEach(other => {
    const on = other === tab;
    other.setAttribute('aria-selected', on);
    other.tabIndex = on ? 0 : -1;
    panel(other).classList.toggle('active', on);
  });
  const addressed = () => tabs.find(tab => tab.hash === location.hash) || tabs[0];
  const open = tab => {
    history.replaceState(null, '', tab === tabs[0] ? location.pathname : tab.hash);
    select(tab);
  };
  select(addressed());
  addEventListener('hashchange', () => select(addressed()));
  list.addEventListener('click', event => {
    const tab = event.target.closest('[role=tab]');
    if (!tab) return;
    event.preventDefault();
    open(tab);
  });
  list.addEventListener('keydown', event => {
    const at = tabs.indexOf(document.activeElement);
    const to = {ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: tabs.length - 1}[event.key];
    if (at < 0 || to === undefined) {
      if (event.key === ' ' && at >= 0) { event.preventDefault(); open(tabs[at]); }
      return;
    }
    event.preventDefault();
    const tab = tabs[(to + tabs.length) % tabs.length];
    open(tab);
    tab.focus();
  });
  const root = document.documentElement, theme = document.querySelector('.theme');
  const dark = () => (root.dataset.theme
    || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
  const label = () => {
    theme.textContent = dark() ? 'Light' : 'Dark';
    theme.setAttribute('aria-label', 'Switch to ' + (dark() ? 'light' : 'dark') + ' mode');
  };
  theme.hidden = false;
  label();
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', label);
  theme.addEventListener('click', () => {
    root.dataset.theme = dark() ? 'light' : 'dark';
    try { localStorage.theme = root.dataset.theme; } catch (e) {}
    label();
  });
  const dialog = document.getElementById('colophon');
  document.querySelector('#about p:last-child a').addEventListener('click', event => {
    if (!dialog.showModal || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    dialog.showModal();
  });
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
})();
</script>
"#

def css := r#"
@font-face { font-family: SourceSerif; src: url(/fonts/regular.woff2); font-weight: 200 900; font-display: swap; }
@font-face { font-family: SourceSerif; src: url(/fonts/italic.woff2); font-weight: 200 900; font-style: italic; font-display: swap; }
:root { color-scheme: light dark; --text: #141414; --muted: #525252; --background: white; --accent: #3d6cf0; --code: .3; }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) { --text: #ededed; --muted: #a3a3a3; --background: #0d0d0e; --accent: #8eaeff; --code: .15; }
}
:root[data-theme="dark"] { color-scheme: dark; --text: #ededed; --muted: #a3a3a3; --background: #0d0d0e; --accent: #8eaeff; --code: .15; }
:root[data-theme="light"] { color-scheme: light; }
.theme {
  position: fixed;
  right: 1.25rem;
  bottom: 1rem;
  z-index: 1;
  border: 0;
  padding: 0;
  background: none;
  color: var(--muted);
  font: inherit;
  font-size: .9rem;
  cursor: pointer;
}
.theme:hover, .theme:focus-visible { color: var(--text); }
* { box-sizing: border-box; }
body { margin: 0; background: var(--background); color: var(--text); font-family: SourceSerif, Charter, serif; -webkit-font-smoothing: antialiased; }
.resume {
  min-height: 100svh;
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  place-items: center;
  isolation: isolate;
  padding: 4rem 2rem 6rem;
  font-size: 1.025rem;
  line-height: 1.32;
  font-weight: 400;
}
.resume article {
  display: grid;
  grid-template-columns: var(--portrait) minmax(0, 1fr);
  gap: .65rem 2.5rem;
  width: min(100%, 52rem);
}
.resume img {
  grid-row: 1 / 3;
  width: 100%;
  height: auto;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  filter: grayscale(1);
  margin-top: .35rem;
}
.resume h1 {
  margin: 0;
  font-size: 1.875rem;
  font-weight: 550;
  letter-spacing: -.04em;
  line-height: 1.2;
}
.resume nav {
  display: flex;
  gap: 1.15rem;
  flex-wrap: wrap;
  margin-top: .35rem;
  font-size: 1rem;
}
.resume nav a { color: var(--muted); text-decoration: none; border-bottom: 1px solid transparent; }
.resume nav a:hover { color: var(--text); }
.resume nav a[aria-selected="true"] { color: var(--text); border-bottom-color: currentColor; }
.resume section + section { margin-top: .4rem; }
.js .resume article > div { display: grid; grid-template-columns: minmax(0, 1fr); align-items: start; }
.js .resume section {
  grid-area: 1 / 1;
  min-width: 0;
  margin: .2rem 0 0;
  visibility: hidden;
  scroll-margin-top: 100vh;
}
.js .resume section.active { visibility: visible; animation: arrive .2s ease; }
@keyframes arrive { from { opacity: 0; } }
.js .resume section h2 { display: none; }
.resume p + p { margin-top: .6rem; }
@media (prefers-reduced-motion: reduce) { .js .resume section.active { animation: none; } }
.resume h2 {
  font-size: 1rem;
  font-weight: 400;
  font-style: italic;
  color: var(--muted);
  margin: .95rem 0 .28rem;
}
.resume ul { margin: 0; padding: 0; list-style: none; }
.resume li { text-wrap: pretty; }
.single-line {
  overflow-x: auto;
}
.single-line li {
  white-space: nowrap;
}
.resume li + li { margin-top: .18rem; }
.resume li small {
  display: block;
  font-size: .875rem;
  color: var(--muted);
  white-space: normal;
}
.resume .single-line li + li { margin-top: .45rem; }
.resume .wrap li:has(small) { margin-bottom: .3rem; }
.resume p { margin: 0; text-wrap: pretty; }
.resume a {
  color: inherit;
  text-decoration: underline;
  text-decoration-color: color-mix(in srgb, currentColor 30%, transparent);
  text-underline-offset: .18em;
  text-decoration-thickness: 1px;
}
.resume a:hover, .resume a:focus-visible {
  color: var(--accent);
  text-decoration-color: currentColor;
}
.elaboration {
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  padding: 2.5svh clamp(1rem, 3vw, 2.5rem);
  pointer-events: none;
  user-select: none;
  font: 13px/1.65 Menlo, Consolas, monospace;
  mask-image: linear-gradient(transparent, #000 6%, #000 88%, transparent);
}
.file {
  font-size: clamp(10px, 1.7svh, 14px);
  line-height: 2.36svh;
  opacity: var(--code);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.line { padding-left: calc((var(--i) + 2) * 1ch); text-indent: -2ch; }
.line span { display: inline-block; max-width: 100%; text-indent: 0; }
.resume article, footer { position: relative; isolation: isolate; }
.resume article::before, footer::before {
  content: "";
  position: absolute;
  inset: -3.5rem;
  --feather: 3.5rem;
  opacity: .75;
  background: var(--background);
  -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--feather), #000 calc(100% - var(--feather)), transparent),
    linear-gradient(transparent, #000 var(--feather), #000 calc(100% - var(--feather)), transparent);
  -webkit-mask-composite: source-in;
  mask-composite: intersect;
  z-index: -1;
  pointer-events: none;
}
footer::before { inset: -1.5rem -2.5rem; --feather: 1.5rem; }
@media (max-width: 53rem) {
  .resume article::before { inset: -1.5rem; --feather: 1.5rem; opacity: .92; }
}
footer {
  position: absolute;
  bottom: 1.1rem;
  color: var(--muted);
  font-size: .85rem;
}
.resume footer a { text-decoration: none; }
.resume footer a:hover { text-decoration: underline; }
.resume dialog {
  width: min(34rem, calc(100vw - 2rem));
  max-height: calc(100svh - 2rem);
  padding: 1.5rem 1.75rem 1.6rem;
  border: 1px solid color-mix(in srgb, var(--text) 18%, transparent);
  border-radius: .5rem;
  background: var(--background);
  color: var(--text);
  line-height: 1.45;
}
.resume dialog::backdrop { background: color-mix(in srgb, var(--background) 72%, transparent); backdrop-filter: blur(3px); }
.resume dialog h2 { margin: 0; font-size: 1.25rem; font-style: normal; font-weight: 550; color: var(--text); letter-spacing: -.02em; }
.resume dialog p { margin-top: .75rem; }
.resume dialog p:last-child { margin-top: 1rem; color: var(--muted); font-size: .93rem; }
.resume dialog form { float: right; margin: -.35rem -.5rem 0 1rem; }
.resume dialog button { border: 0; background: none; color: var(--muted); font: inherit; font-size: 1.4rem; line-height: 1; padding: .2rem .45rem; cursor: pointer; }
.resume dialog button:hover { color: var(--text); }
.resume code { font: .86em Menlo, Consolas, monospace; }
@media (max-width: 53rem) {
  .resume { place-items: start center; padding: 3.5rem 1.5rem 5rem; }
  .resume article { grid-template-columns: minmax(0, 1fr); justify-items: center; gap: .9rem; max-width: 37rem; }
  .resume img { margin: 0; aspect-ratio: 4 / 5; width: 8rem; max-width: 8rem; }
  .resume article > div { justify-self: stretch; }
  .resume header { display: contents; }
  .resume nav { margin: 0; gap: .4rem 1.1rem; justify-content: center; }
  .resume h1 { font-size: 1.6rem; }
  .single-line li { white-space: normal; }
  .theme { right: .75rem; bottom: .75rem; border-radius: 1rem; padding: .25rem .7rem; background: var(--background); }
}
@media (max-width: 23rem) {
  .resume nav { gap: .4rem .7rem; font-size: .9rem; }
}
"#

def page : String :=
  "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\">" ++
  "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">" ++
  "<title>Karun Ram</title><meta name=\"description\" content=\"Karun Ram, Head of Engineering at Axiom Math. Publications and projects.\">" ++
  "<script>document.documentElement.className = 'js'; try { if (localStorage.theme) document.documentElement.dataset.theme = localStorage.theme } catch (e) {}</script>" ++
  "<style>" ++ css ++ "</style></head><body><main class=\"resume\">" ++
  background ++ "<button class=\"theme\" type=\"button\" hidden></button>" ++
  render profile ++ render colophon ++ behavior ++
  "</main></body></html>"

def main : IO Unit := do
  let out : System.FilePath := "build"
  IO.FS.createDirAll (out / "fonts")
  IO.FS.createDirAll (out / "designs/cv")
  IO.FS.createDirAll (out / "papers")
  IO.FS.writeBinFile (out / "papers/vertex-cover-random-graphs.pdf")
    (← IO.FS.readBinFile "papers/vertex-cover-random-graphs.pdf")
  for file in ["fonts/regular.woff2", "fonts/italic.woff2", "fonts/OFL.txt"] do
    IO.FS.writeBinFile (out / file) (← IO.FS.readBinFile file)
  for file in ["favicon.ico", "robots.txt", "apple-touch-icon.png"] do
    IO.FS.writeBinFile (out / file) (← IO.FS.readBinFile ("public/" ++ file))
  IO.FS.writeBinFile (out / "me.jpg") (← IO.FS.readBinFile "src/assets/me.jpg")
  let trace := records.map fun (line, log) => s!"Site.lean:{line}\n{log}"
  IO.FS.writeFile (out / "elaboration.txt") (String.intercalate "\n\n" trace)
  IO.FS.writeFile (out / "reduction.txt") (String.intercalate "\n\n" (replay.toList.map (String.intercalate "\n")))
  IO.FS.writeFile (out / "index.html") page
  IO.FS.writeFile (out / "designs/cv/index.html") page

