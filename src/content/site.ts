// All of the site's copy lives here; both the terminal and the simple page read from it.
//
// Strings may use a tiny markup that <RichText> renders:
//   [text](url)   link      **text**   bold      *text*   italic

export const githubUser = "KamiV2";

/** Repos hidden from the projects list (fetched live from GitHub). */
export const hiddenRepos = ["waterfall", "equi", "spectral-arctic-buoys", "interactive-timeline"];

export const about = [
  "Welcome! My name is Karun Ram, and I'm a quant researcher at Optiver working on low-latency trading system strategy.",
  "I grew up in Toronto, Canada and moved to Chennai, India when I was 9.",
  "I recently graduated from Dartmouth College with a double major in Mathematics and Computer Science. Outside of my courses, I spent time doing research in theoretical CS in formal verification for distributed algorithms, worked as a teaching assistant in the CS department, and played lots of sports (recreationally) with friends.",
  "More broadly, I enjoy all things problem-solving: whether it's solving a difficult conceptual math problem or building algorithms and software to tackle real-world issues. I also enjoy learning - I'm always looking for new things to learn and explore!",
  "In my free time, I enjoy playing video games, solving puzzles, cooking, watching TV, reading murder mysteries, and weightlifting!",
  "tl;dr: I love thinking about and solving challenging problems!",
];

export type Job = {
  title: string;
  company: string;
  companyLink: string;
  dates: string;
  location: string;
  description: string;
};

export const work: Job[] = [
  {
    title: "Quantitative Researcher",
    company: "Optiver",
    companyLink: "https://www.optiver.com",
    dates: "Aug 2025 – Present",
    location: "Austin, TX, USA",
    description: "Delta One",
  },
  {
    title: "Quantitative Trading Intern",
    company: "Optiver",
    companyLink: "https://optiver.com",
    dates: "Jun 2024 - Aug 2024",
    location: "Chicago, IL, USA",
    description: "Options theory, trading bots, sim trading",
  },
  {
    title: "Software Engineer Intern",
    company: "Levo.ai",
    companyLink: "https://www.levo.ai",
    dates: "Jun 2022 - Aug 2022",
    location: "Pleasanton, CA, USA (remote)",
    description: "Identifying personal info in API data (Python)",
  },
  {
    title: "Software Engineer Intern",
    company: "Omega Analytics",
    companyLink: "https://www.omega-analytics.com",
    dates: "Sep 2020 - May 2021",
    location: "Bangalore, India (remote)",
    description: "Algorithm for railway route design (MATLAB)",
  },
];

const advisorLink = "https://sites.google.com/view/siddhartha-jayanti/";
const thesisLink = "https://digitalcommons.dartmouth.edu/cs_senior_theses/53/";

export const thesis = {
  title: "Machine Verification of Correctness for a Concurrent Union-Find Object",
  link: thesisLink,
  advisor: "Siddhartha Jayanti",
  advisorLink,
  year: "2025",
  /** One-liner shown at the top of `thesis` in the terminal. */
  flavor:
    "For my senior thesis, I worked on formal verification for a distributed data structure for the union-find object.",
  /** Shown in the terminal's `thesis` command. */
  abstract: [
    "We consider a family of near-optimal randomized multiprocessor implementations for the union-find problem due to Jayanti and Tarjan–known as the Jayanti-Tarjan Randomized-Linking (JT-RL) union-find objects–and provide the first formal and fully machine-verified proof of their strong linearizability (i.e., correctness).",
    "Our proof, written in TLA+ and verified using TLAPS, is intricate---spanning over 16,000 lines and organized into 20 theorems.",
    "Further, our modelling of the object, and of the corresponding proof, introduces many novel methods---including type isomorphisms, modelling randomness, and using nondeterminism to weaken specifications---which could aid future machine-verification efforts.",
    "Finally, because the proof is machine-certified, engineers can deploy these efficient union-find implementations with a robust guarantee of their correctness, enabling their widespread use without the need to reason explicitly over their possible behaviors.",
  ],
  /** Shown on the simple page. */
  summary: [
    `For my senior thesis, I worked with [Prof. Siddhartha Jayanti](${advisorLink}) on machine-verifying the strong linearizability of the Jayanti-Tarjan union-find object, a concurrent randomized union-find data structure. The specification of the object, and the proof of its correctness, are written in TLA+ and span over 16000 lines, and required the introduction of novel modelling and proof techniques.`,
    "My thesis was awarded departmental high honors, and the research received a $2400 grant under Dartmouth's Lovelace Scholars program. For this work, I was also awarded the Neukom Institute prize for outstanding undergraduate computational research (2nd place).",
    `You can view my work [here](${thesisLink}).`,
  ],
};

export type ContactId = "email" | "linkedin" | "github";

export const contacts: { id: ContactId; text: string }[] = [
  { id: "email", text: "Contact me via [email](mailto:karun.ram.25@dartmouth.edu)" },
  { id: "linkedin", text: "Connect with me on [LinkedIn](https://www.linkedin.com/in/karun-ram/)" },
  { id: "github", text: `Check out my [GitHub](https://github.com/${githubUser})` },
];
