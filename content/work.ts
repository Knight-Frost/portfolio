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
  facts: { figure: string; text: string }[];
  stack: string[];
};

export const projects: Project[] = [
  {
    id: "pathfinder",
    name: "Pathfinder",
    kind: "Career & Education Platform",
    image: pathfinderImg,
    when: "2023 to present",
    role: "Architect and full-stack developer",
    context: "Independent product, in development",
    headline: "Public data on pay, jobs and schooling, gathered into one honest place.",
    story: [
      "Pathfinder pulls government data on pay, job growth and schooling together so people can compare career and education options side by side.",
      "When the single application became hard to change safely, I split it into independently deployable services: a React and TypeScript interface, an API that owns accounts and permissions, and a separate analysis service. Any one of them can be restarted or scaled without touching the others. Every request between them is signed, and the receiving service refuses anything unsigned or altered in transit.",
      "Ingestion workers read several outside sources that use different formats and classification schemes. Each job carries an idempotent key, so a retried or interrupted run can never apply the same records twice, and validation keeps every value accurate about what it measures.",
      "Over five structured review rounds on the running system I found and fixed 12 defects across data accuracy, contradictory outputs and error handling. One analysis path was giving confident answers from unusable data. It now reports that there isn't enough evidence instead, and every fix is documented with its cause.",
    ],
    facts: [
      { figure: "3", text: "independently deployable services, with every request between them signed using HMAC-SHA256" },
      { figure: "12", text: "defects found and fixed over five structured review rounds, each documented with its cause" },
    ],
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
      "A platform that pulls public government data on pay, job growth and schooling into one place. Built with Java, Spring Boot, Python, React and Laravel.",
    points: ["Split the platform into independently deployable services", "Signed every service-to-service request", "Fixed 12 defects in data accuracy and error handling"],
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
