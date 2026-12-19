// The whole article lives here. Text may use a small markup rendered by <RichText>:
//   [text](url)   link        **text**  bold        *text*  italic
//   [^id]         footnote — a citation to `references` below (numbered in that order)

export const githubUser = "KamiV2";
export const repoUrl = "https://github.com/KamiV2/KamiV2.github.io";

/** Repos left out of the Projects table (pulled from GitHub at build time). */
export const hiddenRepos = ["waterfall", "equi", "spectral-arctic-buoys", "interactive-timeline"];

export const title = "Karun Ram";

/** One-line summary under the title. */
export const summary =
  "Head of Engineering at Axiom Math. Mathematics and computer science at Dartmouth College, with research in the formal verification of concurrent algorithms.";

export const contact = {
  email: "mailto:karun.ram.25@dartmouth.edu",
  github: "https://github.com/KamiV2",
  linkedin: "https://www.linkedin.com/in/karun-ram/",
};

/** Top-level sections linked from the header. */
export const navSections = ["education", "career", "research", "projects"];

export const infobox = {
  image: { alt: "Karun Ram" },
  rows: [
    { label: "Education", value: "[Dartmouth College](https://home.dartmouth.edu) (2025)" },
    { label: "Fields", value: "Mathematics, computer science" },
    { label: "Occupation", value: "Head of Engineering" },
    { label: "Employer", value: "[Axiom Math](https://axiommath.ai/)" },
    { label: "Office", value: "Palo Alto, California" },
    { label: "Known for", value: "Machine-verified proof of the Jayanti–Tarjan union-find object" },
    { label: "Awards", value: "Neukom Institute Prize (2nd place)" },
    { label: "Website", value: "[github.com/KamiV2](https://github.com/KamiV2)" },
  ],
};

export const lead = [
  "**Karun Ram** is Head of Engineering at [Axiom Math](https://axiommath.ai/) in Palo Alto, California. He leads 25+ engineers working on model training, infrastructure, and agent research. A 2025 graduate of [Dartmouth College](https://home.dartmouth.edu) with a double major in mathematics and computer science, Ram wrote a senior thesis giving the first fully machine-verified proof of correctness for the Jayanti–Tarjan concurrent union-find object.[^thesis]",
  "Ram's interests span abstract algebra, theoretical computer science and, more broadly, problem-solving of every kind — from difficult conceptual mathematics to building algorithms and software for real-world problems.",
];

export type Position = {
  role: string;
  org: string;
  url: string;
  place: string;
  dates: string;
  note: string;
};

/** Structured career data, for layouts that show a timeline instead of prose. */
export const education = {
  school: "Dartmouth College",
  url: "https://home.dartmouth.edu",
  detail: "Bachelor of Arts in Mathematics and Computer Science",
  year: "2025",
  honors: "Thesis awarded high honors; Neukom Institute Prize, 2nd place; Lovelace Scholar.",
};

const axiom = { org: "Axiom Math", url: "https://axiommath.ai/", place: "Palo Alto, CA" };
const optiver = { org: "Optiver", url: "https://www.optiver.com" };
export const positions: Position[] = [
  {
    ...axiom,
    role: "Head of Engineering",
    dates: "Dec 2026 – Present",
    note: "Model training, infrastructure, and agent research",
  },
  {
    ...axiom,
    role: "Member of Technical Staff",
    dates: "Mar 2026 – Dec 2026",
    note: "Building a superintelligent reasoner",
  },
  {
    ...optiver,
    role: "Quantitative Researcher",
    dates: "Aug 2025 – Feb 2026",
    note: "Delta One (HFT)",
    place: "Austin, TX",
  },
  {
    org: education.school,
    url: education.url,
    role: "Research Assistant",
    dates: "Jan 2024 – Jun 2025",
    note: "Distributed computing and verification",
    place: "Hanover, NH",
  },
  {
    ...optiver,
    role: "Quantitative Trading Intern",
    dates: "Jun 2024 – Aug 2024",
    note: "Options theory, trading bots, and simulated trading",
    place: "Chicago, IL",
  },
];
export type Section = {
  id: string;
  title: string;
  body: string[];
  subsections?: Section[];
};

export const sections: Section[] = [
  {
    id: "early-life",
    title: "Early life",
    body: ["Ram grew up in Toronto, Canada, and moved to Chennai, India, at the age of nine."],
  },
  {
    id: "education",
    title: "Education",
    body: [
      "Ram attended [Dartmouth College](https://home.dartmouth.edu) from 2021 to 2025, earning a Bachelor of Arts in Mathematics and Computer Science.[^thesis] He participated in Dartmouth Quant Club and Dartmouth Tech Consulting Group and served as a teaching assistant for Discrete Mathematics, Algorithms, and Randomized Algorithms.",
    ],
  },
  {
    id: "career",
    title: "Career",
    body: [],
    subsections: [
      {
        id: "early-career",
        title: "Internships",
        body: [
          "From September 2020 to May 2021, Ram worked remotely as a software engineering intern at [Omega Analytics](https://www.omega-analytics.com) in Bangalore, developing an algorithm for railway route design in MATLAB. In the summer of 2022, Ram interned remotely as a software engineer at [Levo.ai](https://www.levo.ai) of Pleasanton, California, working in Python on identifying personal information in API data.",
          "In the summer of 2024, Ram was a quantitative trading intern at [Optiver](https://optiver.com) in Chicago, working on options theory, trading bots and simulated trading.",
        ],
      },
      {
        id: "dartmouth-research",
        title: "Dartmouth College",
        body: ["From January 2024 to June 2025, Ram worked as a research assistant in distributed computing and verification at Dartmouth College in Hanover, New Hampshire."],
      },
      {
        id: "optiver",
        title: "Optiver",
        body: [
          "From August 2025 to February 2026, Ram worked on high-frequency trading as a quantitative researcher on Optiver’s Delta One team in Austin.[^optiver]",
        ],
      },
      {
        id: "axiom",
        title: "Axiom Math",
        body: ["Ram joined [Axiom Math](https://axiommath.ai/) as a Member of Technical Staff in March 2026. In December 2026, he became Head of Engineering, leading 25+ engineers across model training, infrastructure, and agent research."],
      },
    ],
  },
  {
    id: "research",
    title: "Research",
    body: [],
    subsections: [
      {
        id: "senior-thesis",
        title: "Senior thesis",
        body: [
          "Ram's senior thesis, *Machine Verification of Correctness for a Concurrent Union-Find Object*, was advised by [Siddhartha Jayanti](https://sites.google.com/view/siddhartha-jayanti/).[^thesis] It considers the Jayanti–Tarjan Randomized-Linking (JT-RL) union-find objects — a family of near-optimal randomized multiprocessor implementations of the union-find problem — and gives the first formal, fully machine-verified proof of their strong linearizability, that is, of their correctness.",
          "The proof is written in TLA+ and checked with the TLA+ Proof System (TLAPS). It spans over 16,000 lines, organised into 20 theorems.[^thesis] Modelling the object and its proof required several new techniques, including type isomorphisms, a way of modelling randomness, and the use of nondeterminism to weaken specifications, which the thesis argues could aid future machine-verification efforts. Because the proof is machine-certified, engineers can deploy these union-find implementations with a robust guarantee of correctness, without needing to reason explicitly about their possible behaviours.",
          "The TLA+ sources are available on GitHub.[^tla-repo]",
        ],
      },
      {
        id: "recognition",
        title: "Recognition",
        body: [
          "The thesis was awarded high honors by the department. The research was supported by a $2,400 grant from Dartmouth's Lovelace Scholars program, and received second place in the Neukom Institute Prize for outstanding undergraduate computational research.",
        ],
      },
    ],
  },
  {
    id: "projects",
    title: "Projects",
    body: [
      "Ram publishes personal projects on [GitHub](https://github.com/KamiV2). The table below lists public repositories and is regenerated each time this page is built.",
    ],
  },
  {
    id: "personal-life",
    title: "Personal life",
    body: [
      "Outside of work, Ram's interests include video games, puzzles, cooking, television, murder mysteries and weightlifting. Ram describes a love of learning, and of thinking about and solving challenging problems.",
    ],
  },
];

/** Section that the build-time GitHub table is rendered under. */
export const projectsSectionId = "projects";

export const references: { id: string; text: string }[] = [
  { id: "optiver", text: '"[Optiver](https://www.optiver.com)". *optiver.com*.' },
  {
    id: "thesis",
    text: 'Ram, Karun (2025). "[Machine Verification of Correctness for a Concurrent Union-Find Object](https://digitalcommons.dartmouth.edu/cs_senior_theses/53/)". *Dartmouth College Computer Science Senior Theses*.',
  },
  {
    id: "tla-repo",
    text: '"[concurrent-union-find-verification](https://github.com/KamiV2/concurrent-union-find-verification)". *GitHub*.',
  },
];

export const externalLinks = [
  { label: "GitHub", detail: "github.com/KamiV2", href: "https://github.com/KamiV2" },
  { label: "LinkedIn", detail: "linkedin.com/in/karun-ram", href: "https://www.linkedin.com/in/karun-ram/" },
  { label: "Email", detail: "karun.ram.25@dartmouth.edu", href: "mailto:karun.ram.25@dartmouth.edu" },
];

export const categories = [
  "Dartmouth College alumni",
  "People from Toronto",
  "People from Chennai",
  "Quantitative researchers",
  "Formal methods researchers",
  "Optiver people",
];
