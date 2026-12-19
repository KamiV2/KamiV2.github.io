// The whole article lives here. Text may use a small markup rendered by <RichText>:
//   [text](url)   link        **text**  bold        *text*  italic
//   [^id]         footnote — a citation to `references` below (numbered in that order)

export const githubUser = "KamiV2";
export const repoUrl = "https://github.com/KamiV2/KamiV2.github.io";

/** Repos left out of the Projects table (pulled from GitHub at build time). */
export const hiddenRepos = ["waterfall", "equi", "spectral-arctic-buoys", "interactive-timeline"];

export const title = "Karun Ram";

export const infobox = {
  image: { alt: "Karun Ram" },
  rows: [
    { label: "Education", value: "[Dartmouth College](https://home.dartmouth.edu) (2025)" },
    { label: "Fields", value: "Mathematics, computer science" },
    { label: "Occupation", value: "Quantitative researcher" },
    { label: "Employer", value: "[Optiver](https://www.optiver.com)" },
    { label: "Based in", value: "Austin, Texas" },
    { label: "Known for", value: "Machine-verified proof of the Jayanti–Tarjan union-find object" },
    { label: "Awards", value: "Neukom Institute Prize (2nd place)" },
    { label: "Website", value: "[github.com/KamiV2](https://github.com/KamiV2)" },
  ],
};

export const lead = [
  "**Karun Ram** is a quantitative researcher at [Optiver](https://www.optiver.com) in Austin, Texas, working on strategy for low-latency trading systems.[^optiver] A 2025 graduate of [Dartmouth College](https://home.dartmouth.edu) with a double major in mathematics and computer science, Ram wrote a senior thesis giving the first fully machine-verified proof of correctness for the Jayanti–Tarjan concurrent union-find object.[^thesis]",
  "Ram's interests span abstract algebra, theoretical computer science and, more broadly, problem-solving of every kind — from difficult conceptual mathematics to building algorithms and software for real-world problems.",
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
      "Ram attended [Dartmouth College](https://home.dartmouth.edu), graduating in 2025 with a double major in mathematics and computer science.[^thesis] Outside of coursework, Ram did research in theoretical computer science on the formal verification of distributed algorithms, worked as a teaching assistant in the computer science department, and played a range of recreational sports.",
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
        id: "optiver",
        title: "Optiver",
        body: [
          "Ram joined Optiver's Austin office as a quantitative researcher in August 2025, working in Delta One.[^optiver]",
        ],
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
  "[KamiV2](https://github.com/KamiV2) on GitHub",
  "[Karun Ram](https://www.linkedin.com/in/karun-ram/) on LinkedIn",
  "[Email](mailto:karun.ram.25@dartmouth.edu)",
];

export const categories = [
  "Dartmouth College alumni",
  "People from Toronto",
  "People from Chennai",
  "Quantitative researchers",
  "Formal methods researchers",
  "Optiver people",
];
