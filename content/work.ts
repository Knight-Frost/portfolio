import type { StaticImageData } from "next/image";
import campImg from "@/public/media/camp-burnt-gin.jpg";
import futureImg from "@/public/media/futureyou.jpg";
import pathfinderImg from "@/public/media/pathfinder.jpg";
import wyncrestImg from "@/public/media/wyncrest.jpg";

/**
 * The four projects and the experience timeline, worded from the Master CV.
 * Nothing here should claim more than the CV does; if the CV changes, this
 * file changes with it.
 */

export type Project = {
  id: string;
  name: string;
  /** The one-line label under the title on the home page card. */
  kind: string;
  image: StaticImageData;
  when: string;
  role: string;
  context: string;
  headline: string;
  story: string[];
  /** Optional second part of the story, shown under a "Behind the product" heading. */
  behind?: string[];
  /** Label over the facts box. Defaults to "Highlights". */
  factsLabel?: string;
  facts: { figure: string; text: string }[];
  stack: string[];
  /** Optional closing line, e.g. the product's current status. */
  status?: string;
};

export const projects: Project[] = [
  {
    id: "pathfinder",
    name: "Pathfinder",
    kind: "Career & Education Platform",
    image: pathfinderImg,
    when: "2023 to present",
    role: "Architect and full-stack developer",
    context: "Independent product in development",
    /*
     * Pathfinder is proprietary. This entry says WHAT it helps people do and
     * never HOW it does it: no data sources, no pipeline or service internals,
     * no product strategy. Keep that line when editing anything about it,
     * here or in the experience entry below.
     */
    headline: "Making career and education decisions easier to navigate.",
    story: [
      "Pathfinder is a platform designed to help people explore career opportunities and educational pathways through accessible, relevant information. It brings useful context into one place, helping people better understand their options and make more informed decisions about their future.",
    ],
    behind: [
      "I have been designing and developing Pathfinder independently since 2023, taking responsibility for its architecture, backend services, data infrastructure and user interface.",
      "As the project grew, I moved beyond a single application into a system of independently deployable services, with clearly defined responsibilities and secure communication between them.",
      "A significant part of the engineering work has involved ensuring that information is handled consistently, that services communicate reliably, and that the system responds appropriately when information is incomplete or unreliable.",
    ],
    factsLabel: "Engineering highlights",
    facts: [
      { figure: "3", text: "independently deployable services with authenticated communication" },
      { figure: "12", text: "issues identified and resolved across five structured engineering review rounds" },
    ],
    status: "Pathfinder remains under active development.",
    stack: ["Java 17", "Spring Boot", "Python", "React", "TypeScript", "Laravel 12", "MySQL", "Redis", "Docker", "Playwright"],
  },
  {
    id: "wyncrest",
    name: "Wyncrest",
    kind: "Rental & Payments Platform",
    image: wyncrestImg,
    when: "2023 to 2025",
    role: "Software engineer",
    context: "Early-stage venture",
    headline: "A rental platform where every dollar can be traced back to its source.",
    story: [
      "Landlords list properties, tenants apply and sign contracts, and rent payments are tracked and reconciled. I owned the product and the architecture end to end: listings, applications, contracts, rent, payments, maintenance and messaging, across separate tenant, landlord and administrator experiences.",
      "The financial core treats every charge, payment, credit, adjustment and refund as a permanent entry that is never edited. That means any disputed balance can be rebuilt from its source records. Duplicate charges are refused, and database transactions guard every write.",
      "Permissions are enforced on the server across 10 administrative capabilities, with safeguards against locking yourself out and an audit record of every change. Containerized environments mean every setup runs an identical stack.",
    ],
    facts: [
      { figure: "1,080", text: "automated unit and integration tests, run against a real database and queue rather than mocks" },
      { figure: "10", text: "administrative capabilities enforced server-side, every change audited" },
    ],
    stack: ["React", "TypeScript", "Laravel 12", "MySQL", "Redis", "Docker", "GitHub Actions"],
  },
  {
    id: "camp-burnt-gin",
    name: "Camp Burnt Gin",
    kind: "Camp Application & Records System",
    image: campImg,
    when: "2025 to 2026",
    role: "Systems lead engineer, client engagement",
    context: "Winthrop University senior capstone",
    headline: "A camp's paper process, turned into software the client now runs themselves.",
    story: [
      "The camp's application process had never been written down. I led our development team for the client, ran requirements sessions with the camp director, and turned a process that lived in people's heads into a specification the team built against.",
      "I delivered the React front end and the REST APIs over a MySQL database. Staff, administrators and medical reviewers each have their own review area, each role can only reach the records it is permitted to see, and sensitive data is encrypted.",
      "We released to production on Linux and AWS EC2 after 231 automated tests passed. I then supported the live system, reproducing reported issues and reading logs to trace each one through interface, application and database before verifying the fix. We handed it over with an operating handbook and staff training so the client could maintain it independently.",
    ],
    facts: [
      { figure: "250+", text: "applications a year, across four user roles, in English and Spanish" },
      { figure: "231", text: "automated tests passed before release to production" },
    ],
    stack: ["React", "TypeScript", "Laravel 12", "PHP 8.3", "MySQL", "AWS EC2", "Linux"],
  },
  {
    id: "futureyou",
    name: "FutureYou",
    kind: "Personal Finance Tool",
    image: futureImg,
    when: "2026",
    role: "Builder and presenter",
    context: "LetsBuild 26.3 FinTech Hackathon",
    headline: "Change one money decision and see where it leads.",
    story: [
      "You enter your finances, change one decision, and see how it affects you later. We built and presented it in 24 hours.",
      "All of the arithmetic lives in a deterministic layer. The language model is only used to explain the results, so it can describe a figure but never alter one. That guardrail is enforced by the architecture, not by prompt instructions.",
    ],
    facts: [
      { figure: "4th", text: "of 18 entries" },
      { figure: "24h", text: "from idea to presented product" },
    ],
    stack: ["React", "Vite", "Laravel", "PHP", "LLM API integration"],
  },
];

export type Role = {
  id: string;
  company: string;
  title: string;
  when: string;
  summary: string;
  points: string[];
};

export const experience: Role[] = [
  {
    id: "pathfinder",
    company: "Pathfinder",
    title: "Architect and full-stack developer",
    when: "2023 to present",
    summary:
      "A career and education platform that helps people explore their options and make more informed decisions about their future. Built with Java, Spring Boot, Python, React and Laravel.",
    points: ["Designed a system of independently deployable services", "Secured communication between services", "Resolved 12 issues across five engineering review rounds"],
  },
  {
    id: "camp-burnt-gin",
    company: "Camp Burnt Gin",
    title: "Systems lead engineer, client engagement",
    when: "2025 to 2026",
    summary:
      "An application and records platform that replaced a camp's paper process, delivered to an external client and deployed on AWS EC2.",
    points: ["Led requirements with the camp director", "Served 250+ applications a year in two languages", "Released after 231 automated tests passed"],
  },
  {
    id: "wyncrest",
    company: "Wyncrest",
    title: "Software engineer",
    when: "2023 to 2025",
    summary: "A rental and payments platform for landlords and tenants, built with Laravel, React and MySQL.",
    points: ["Owned the product and architecture end to end", "Built permanent, append-only financial records", "Maintained 1,080 automated tests"],
  },
];
