import Link from "next/link";
import Image from "next/image";
import portrait from "../../assets/me.jpg";
import { contact, education, positions, title } from "../../content/article";
import s from "./profile.module.css";

const editions = ["vellum", "orbit", "letter"] as const;
type Edition = typeof editions[number];
const thesis = "https://digitalcommons.dartmouth.edu/cs_senior_theses/53/";
const proof = contact.github + "/concurrent-union-find-verification";

// A binary tree with the two outer branches bent towards the root.
function Tree({ x = 160, y = 30, span = 76, depth = 5 }) {
  return (
    <g>
      {depth > 0 && [-1, 1].map(sign => {
        const child = x + sign * span;
        return (
          <g key={sign}>
            <path d={`M${x} ${y} C${x} ${y+24} ${child} ${y+18} ${child} ${y+42}`} />
            <Tree x={child} y={y+42} span={span/2} depth={depth-1} />
          </g>
        );
      })}
      <circle cx={x} cy={y} r={depth + 1.6} fill="currentColor" />
    </g>
  );
}

function Figure({ edition }: { edition: Edition }) {
  if (edition === "letter") return <Image src={portrait} alt={title} width={106} height={132} />;
  return (
    <svg viewBox="0 0 320 270" fill="none" stroke="currentColor" aria-hidden="true">
      {edition === "vellum" ? <Tree /> : Array.from({ length: 42 }, (_, i) => (
        <ellipse key={i} cx="160" cy="135" rx={148-i*1.6} ry={48+i*.65}
          transform={`rotate(${-32+i*3.3} 160 135)`} strokeWidth=".65" />
      ))}
    </svg>
  );
}

export default function Profile({ edition }: { edition: Edition }) {
  const next = editions[(editions.indexOf(edition)+1)%editions.length];
  return (
    <main className={`${s.page} ${s[edition]}`}>
      <div className={s.wrap}>
        <header><a href="/designs/">← Layouts</a><span>{edition}</span><a href={`/designs/${next}/`}>Next →</a></header>
        <section className={s.hero}>
          <Figure edition={edition} />
          <div>
            <small>Palo Alto, California</small>
            <h1>{title}</h1>
            <p>I’m {positions[0].role} at <a href={positions[0].url}>{positions[0].org}</a>. I lead 25+ engineers working on model training, infrastructure, and agent research.</p>
          </div>
        </section>
        <section className={s.study}>
          <h2>Research <i>2025</i></h2>
          <div>
            <p>At <a href={education.url}>Dartmouth</a>, I studied mathematics and computer science. For my thesis, I used TLA+ to prove that the Jayanti–Tarjan union-find algorithm works correctly even when multiple threads update it at once.</p>
            <nav><a href={thesis}>Read the thesis ↗</a><a href={proof}>View the proof ↗</a></nav>
          </div>
        </section>
        <footer><a href={contact.email}>Email</a><a href={contact.github}>GitHub</a><a href={contact.linkedin}>LinkedIn</a><Link href="/">Full profile →</Link></footer>
      </div>
    </main>
  );
}
