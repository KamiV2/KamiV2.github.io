import Image from "next/image";
import portrait from "@/assets/me.jpg";
import { externalLinks, positions, title } from "@/content/article";
import { sourceSerif } from "../fonts";
import styles from "./minimal.module.css";

export const metadata = { title, robots: { index: false } };

// The application tree for the Lean term fun x => g (f x).
function Proof() {
  return (
    <svg className={styles.proof} aria-hidden="true" viewBox="0 0 700 184">
      <g fill="none" stroke="currentColor">
        <path d="M92 32 C92 80 225 48 225 82 M358 32 C358 80 225 48 225 82" />
        <path d="M225 108 C225 152 350 122 350 155 M580 56 C580 144 350 106 350 155" />
      </g>
      <g textAnchor="middle" fill="currentColor">
        <text x="92" y="24">x : α</text>
        <text x="358" y="24">f : α → β</text>
        <text x="580" y="48">g : β → γ</text>
        <text x="225" y="101">f x : β</text>
        <text x="350" y="175">g (f x) : γ</text>
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="1.5" className={styles.trace}>
        <path pathLength="1" d="M92 32 C92 80 225 48 225 82" />
        <path pathLength="1" d="M358 32 C358 80 225 48 225 82" />
        <path pathLength="1" d="M225 108 C225 152 350 122 350 155" />
        <path pathLength="1" d="M580 56 C580 144 350 106 350 155" />
      </g>
    </svg>
  );
}

export default function Profile() {
  const current = positions[0];
  return (
    <main className={`${styles.resume} ${sourceSerif.className}`}>
      <article>
        <Image src={portrait} alt={title} width={192} height={288} loading="eager" />
        <header>
          <h1>{title}</h1>
          <nav aria-label="Contact">
            {externalLinks.map(({ label, href }) => (
              <a key={label} href={href}>{label}</a>
            ))}
          </nav>
        </header>
        <div>
          <p>
            I’m {current.role} at <a href={current.url}>{current.org}</a>.
            My team trains models and builds Lean tools and agents that prove theorems.
          </p>
          <section>
            <h2>Publications</h2>
            <ul className={styles.publications}>
              <li>
                Strong Linearizability and Machine-Verification of Concurrent Union-Find
                <small>To appear at SPAA 2027</small>
              </li>
              <li>
                <a href="https://arxiv.org/abs/2606.26442">AXLE: A Cloud Infrastructure for Lean 4 Theorem Proving Utilities</a>
                <small>Best Paper at ICML 2026, AI4Math Workshop</small>
              </li>
              <li>
                <a href="https://digitalcommons.dartmouth.edu/cs_senior_theses/53/">Machine Verification of Correctness for a Concurrent Union-Find Object</a>
                <small>Senior thesis</small>
              </li>
            </ul>
          </section>
          <section>
            <h2>Projects</h2>
            <ul>
              <li><a href="https://axle.axiommath.ai/">AXLE</a> — check and simplify Lean proofs online.</li>
              <li><a href="https://github.com/KamiV2/seaweed-braid">Seaweed Braid</a> — a puzzle game.</li>
              <li><a href="https://github.com/KamiV2/Satellite-Pixel-Art">Satellite Pixel Art</a> — turn satellite images into pixel art.</li>
            </ul>
          </section>
        </div>
      </article>
      <Proof />
    </main>
  );
}
