/**
 * The four projects, worded from the Master CV. Nothing here should claim more
 * than the CV does; if the CV changes, this file changes with it.
 */

export type Paper = "plain" | "ruled" | "grid" | "kraft";

export type Project = {
  id: string;
  name: string;
  when: string;
  role: string;
  context: string;
  headline: string;
  story: string[];
  /** The two or three facts a reader should leave with. `figure` gets the hand-drawn circle. */
  facts: { figure: string; text: string }[];
  stack: string[];
  paper: Paper;
};

export const projects: Project[] = [
  {
    id: "wyncrest",
    name: "Wyncrest",
    when: "2023 to 2025",
    role: "Software engineer",
    context: "Early-stage venture",
    headline: "A rental platform where every dollar can be traced back.",
    story: [
      "Landlords list properties, tenants apply and sign contracts, and rent gets tracked and reconciled. I owned the product and the architecture end to end: listings, applications, contracts, rent, payments, maintenance and messaging, across separate tenant, landlord and administrator experiences.",
      "The financial core was designed to survive an argument. Every charge, payment, credit, adjustment and refund is a permanent entry that is never edited, so any disputed balance can be rebuilt from its source records. Duplicate charges are refused, and database transactions guard every write.",
    ],
    facts: [
      { figure: "1,080", text: "automated tests, run against a real database and queue instead of mocks. A failing push could not merge." },
      { figure: "10", text: "administrative capabilities, each enforced on the server, with protection against locking yourself out and an audit record of every change." },
    ],
    stack: ["React", "TypeScript", "Laravel 12", "MySQL", "Redis", "Docker", "GitHub Actions"],
    paper: "ruled",
  },
  {
    id: "camp-burnt-gin",
    name: "Camp Burnt Gin",
    when: "2025 to 2026",
    role: "Systems lead engineer",
    context: "Client engagement, Winthrop University capstone",
    headline: "Turning a camp's paper process into software they now run themselves.",
    story: [
      "The camp's application process had never been written down. I led our team for the client, sat in requirements sessions with the camp director, and turned what lived in people's heads into a specification we could build against.",
      "I delivered the React front end and the REST APIs over MySQL. Staff, administrators and medical reviewers each get their own review area, and each role can only reach the records it is allowed to see. Sensitive data is encrypted. After release on AWS EC2 I supported the live system, reproducing reported issues and reading logs to trace them through interface, application and database. Then we handed it over with an operating handbook and staff training.",
    ],
    facts: [
      { figure: "250+", text: "applications a year, across four user roles, in English and Spanish." },
      { figure: "231", text: "automated tests passed before it went to production." },
    ],
    stack: ["React", "TypeScript", "Laravel 12", "PHP 8.3", "MySQL", "AWS EC2", "Linux"],
    paper: "plain",
  },
  {
    id: "pathfinder",
    name: "Pathfinder",
    when: "2023 to now",
    role: "Architect and full-stack developer",
    context: "Independent product, in development",
    headline: "Public data on pay, jobs and schooling, gathered into one honest place.",
    story: [
      "Pathfinder pulls government data on pay, job growth and schooling together so people can compare career and education options. When the single application became hard to change safely, I split it into independently deployable services: a React interface, an API that owns accounts and permissions, and a separate analysis service. Every request between them is signed, and anything unsigned or altered in transit is refused.",
      "Ingestion workers read several outside sources with different formats and classification schemes. Each job has an idempotent key, so a retried or interrupted run can never apply the same records twice. When I reviewed the running system, one analysis path was giving confident answers from unusable data. Now it says there isn't enough evidence instead.",
    ],
    facts: [
      { figure: "12", text: "defects found and fixed over five structured review rounds, each documented with its cause." },
      { figure: "3", text: "independently deployable services, and every request between them is signed with HMAC-SHA256." },
    ],
    stack: ["Java 17", "Spring Boot", "Python", "React", "TypeScript", "Laravel 12", "MySQL", "Redis", "Docker", "Playwright"],
    paper: "grid",
  },
  {
    id: "futureyou",
    name: "FutureYou",
    when: "2026",
    role: "Builder and presenter",
    context: "LetsBuild 26.3 FinTech Hackathon",
    headline: "Change one money decision and see where it leads.",
    story: [
      "You enter your finances, change one decision, and see how it plays out later. We built and presented it in 24 hours.",
      "All the arithmetic lives in a deterministic layer. The language model is only allowed to explain the results, so it can describe a figure but never change one. That rule is enforced by the architecture, not by asking the model nicely.",
    ],
    facts: [{ figure: "4th", text: "of 18 entries." }],
    stack: ["React", "Vite", "Laravel", "PHP", "LLM API"],
    paper: "kraft",
  },
];
