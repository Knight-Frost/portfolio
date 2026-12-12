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
  /**
   * The highlights panel. Mark one fact `primary` to make it the lead
   * highlight: it is set larger, the others support it, and on small screens
   * the panel moves above the description so the result is seen first.
   */
  facts: { figure: string; text: string; primary?: boolean }[];
  stack: string[];
  /** Optional closing line, e.g. the product's current status. */
  status?: string;
  /** Optional interactive section shown after the description. */
  demo?: { kind: "ledger"; label: string; title: string; description: string };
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
      { figure: "3", text: "Independently deployable services with authenticated communication." },
      { figure: "12", text: "Issues identified and resolved across five structured engineering review rounds." },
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
      "Wyncrest is a rental management platform designed to bring the essential parts of property operations into one place. Landlords can list properties, tenants can apply and sign rental agreements, and rental payments can be recorded and reconciled alongside the day-to-day management of properties.",
      "I owned the product and its architecture end to end, developing the systems that support property listings, applications, contracts, payments, maintenance and communication between tenants, landlords and administrators.",
      "A central part of the engineering work was financial accountability. Every charge, payment, credit, adjustment and refund is recorded as a permanent entry rather than silently overwritten. This makes it possible to reconstruct a balance from its underlying records and maintain a consistent financial history.",
      "I also implemented server-enforced permissions across 10 administrative capabilities, audit records for changes and safeguards against duplicate financial transactions.",
    ],
    facts: [
      {
        figure: "1,080",
        text: "Automated unit and integration tests, running against a real database and message queue rather than relying on mocks.",
      },
      { figure: "10", text: "Administrative capabilities with server-side permission enforcement and audited changes." },
    ],
    stack: ["React", "TypeScript", "Laravel 12", "MySQL", "Redis", "Docker", "GitHub Actions"],
    demo: {
      kind: "ledger",
      label: "Try it",
      title: "The ledger rule",
      description:
        "Financial records should never silently change. When a correction is needed, a new entry records it. The balance is calculated from the complete history, keeping every transaction traceable.",
    },
  },
  {
    id: "camp-burnt-gin",
    name: "Camp Burnt Gin",
    kind: "Camp Application & Records System",
    image: campImg,
    when: "2025 to 2026",
    role: "Systems lead engineer, client engagement",
    context: "Winthrop University senior capstone",
    headline: "A camp's paper-based process, transformed into software the client can manage themselves.",
    story: [
      "Camp Burnt Gin needed a better way to manage its application and administrative processes. Much of the existing workflow had never been formally documented, relying instead on knowledge held by the people running the camp.",
      "I led the development team, conducted requirements sessions with the camp director, and translated those existing processes into a specification that the team could build against.",
      "I delivered the React application and REST APIs backed by MySQL. The system supports more than 250 applications annually, with separate working areas for staff, administrators and medical reviewers.",
      "Each user role has defined access to the records it is permitted to view. Sensitive information is encrypted, and the application supports both English and Spanish.",
      "Following development, I oversaw production deployment on Linux and AWS EC2. The system passed 231 automated tests before release.",
      "I also supported the live application, investigated reported issues, reviewed logs across the application and database, and prepared operating documentation and staff training to help the client manage the system independently.",
    ],
    facts: [
      { figure: "250+", text: "Applications handled annually across four user roles, in English and Spanish." },
      { figure: "231", text: "Automated tests passed before production release." },
    ],
    stack: ["React", "TypeScript", "Laravel 12", "PHP 8.3", "MySQL", "AWS EC2", "Linux"],
  },
  {
    id: "futureyou",
    name: "FutureYou",
    kind: "Personal Finance & Decision-Support System",
    image: futureImg,
    when: "2026",
    role: "Solo builder and presenter",
    /* Spelled as supplied by Elton; the CV writes it "LetsBuild 26.3". */
    context: "Let'sBuild 26.3 FinTech Hackathon",
    headline: "Understand how today's financial decisions can shape tomorrow.",
    story: [
      "FutureYou is a financial decision-support system developed during the Let'sBuild 26.3 FinTech Hackathon. Its purpose was to help people make better-informed financial decisions by allowing them to explore how changes in their financial circumstances could affect future outcomes.",
      "Users can enter their financial information, adjust a decision and see how that change influences their projected position over time.",
      "The system was designed with a clear separation between financial calculations and AI-generated explanations.",
      "Financial calculations are handled by a deterministic layer, ensuring that numerical results are governed by defined logic rather than generated by a language model. AI is used to explain those results in accessible language, without having authority to alter the underlying figures.",
      "I independently developed and presented the project within 24 hours, finishing fourth among 18 competing entries.",
    ],
    facts: [
      { figure: "4th Place", text: "Among 18 competing entries.", primary: true },
      { figure: "24 Hours", text: "From initial idea to presented product." },
      { figure: "Solo Development", text: "Independently built and presented without a team." },
    ],
    stack: ["React", "Vite", "Laravel", "PHP", "LLM API Integration"],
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
