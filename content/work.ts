import type { StaticImageData } from "next/image";
import campImg from "@/public/media/camp-burnt-gin.jpg";
import futureImg from "@/public/media/futureyou.jpg";
import pathfinderImg from "@/public/media/pathfinder.jpg";
import wyncrestImg from "@/public/media/wyncrest.jpg";

/**
 * The four projects and the experience timeline.
 *
 * Sources, in order of authority: Elton's own word, the public repositories
 * (github.com/Knight-Frost) for figures they report, then the Master CV.
 * Nothing here should claim more than those do. Figures checked 2026-12-14:
 * Wyncrest's 1,101 tests and 11 enforced capabilities come from its README's
 * verification run; FutureYou's stack comes from its repository.
 */

export type Project = {
  id: string;
  name: string;
  /** The category label: eyebrow on the project page, second line on the home card. */
  kind: string;
  /** One line on the home page card saying what the project is for. */
  tagline: string;
  /** Meta description for the project page. */
  description: string;
  image: StaticImageData;
  when: string;
  role: string;
  context: string;
  /** The statement under the title in the project hero. */
  headline: string;
  /** Opening paragraphs; the first is set larger. */
  intro: string[];
  /** The rest of the story, each part under its own heading. */
  sections: { heading: string; body: string[] }[];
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
  demo?: { kind: "ledger"; label: string; title: string; description: string[] };
};

export const projects: Project[] = [
  {
    id: "pathfinder",
    name: "Pathfinder",
    kind: "Career & Education Platform",
    tagline: "Bringing clarity to career and educational decisions.",
    description:
      "Pathfinder is an independent career and education platform, designed and built by Elton Sakyi, that helps people understand their options and approach important decisions with better information.",
    image: pathfinderImg,
    when: "2023 to present",
    role: "Architect & Full-Stack Developer",
    context: "Independent product in development",
    /*
     * Pathfinder is proprietary. This entry says WHAT it helps people do and
     * never HOW it does it: no data sources, no pipeline or service internals,
     * no request-signing scheme, no product strategy or roadmap. Keep that line
     * when editing anything about it, here or in the experience entry below.
     */
    headline: "Making sense of the choices that shape one’s future.",
    intro: [
      "Choosing a career or deciding what to study can involve a surprising amount of uncertainty. The information is often scattered across different sources, leaving people to assemble the larger picture for themselves.",
      "Pathfinder is an independent career and education platform built to make that process more coherent. Its purpose is to help people understand the opportunities available to them and approach important decisions with better information and greater clarity.",
    ],
    sections: [
      {
        heading: "Behind the Product",
        body: [
          "I have developed Pathfinder on my own since 2023, with responsibility for its conception, technical architecture, backend services and user-facing application.",
          "As the product grew, the single application it started as became difficult to change safely. I divided it into independently deployable services, each with a defined responsibility and authenticated communication with the others, so that any one of them can be restarted or scaled without disturbing the rest.",
          "A harder question has been how the application should behave when the information it needs is incomplete, unavailable or uncertain. There is a difference between an answer that looks convincing and one that can actually be substantiated, and preserving that difference has guided much of Pathfinder’s development.",
        ],
      },
    ],
    factsLabel: "Engineering highlights",
    facts: [
      {
        figure: "3",
        text: "Independently deployable services, each with a defined responsibility and authenticated communication.",
        primary: true,
      },
      { figure: "Independent Development", text: "One developer, from the first idea through architecture and implementation." },
      {
        figure: "Information Integrity",
        text: "Care for how information is presented, including when reliable information is incomplete or unavailable.",
      },
    ],
    status: "Pathfinder remains an independent product under active development.",
    stack: ["Java 17", "Spring Boot", "Python", "React", "TypeScript", "Laravel 12", "MySQL", "Redis", "Docker", "Playwright"],
  },
  {
    id: "wyncrest",
    name: "Wyncrest",
    kind: "Rental & Payments Platform",
    tagline: "Bringing order and financial accountability to rental management.",
    description:
      "Wyncrest is a rental management platform whose ledger never edits a financial record: corrections are new entries, so every balance can be traced back to the transactions behind it.",
    image: wyncrestImg,
    when: "2023 to 2025",
    role: "Software Engineer",
    context: "Early-stage venture, taken through private demonstration",
    headline: "Every transaction has a history. Every balance should have an explanation.",
    intro: [
      "Managing a rental property involves considerably more than collecting rent. There are applications to review, agreements to maintain, repairs to coordinate, payments to reconcile, and records that must remain accurate long after a transaction has taken place.",
      "Wyncrest was built to bring those responsibilities into a single platform for landlords, tenants and property administrators.",
    ],
    sections: [
      {
        heading: "Engineering for Accountability",
        body: [
          "I took responsibility for the product’s technical development, building the systems behind property listings, applications, rental agreements, payments, maintenance requests and the messages exchanged between the people involved.",
          "The decision that shaped the most of that work concerned how financial information is recorded.",
          "When a financial record needs to be corrected in Wyncrest, the original transaction is preserved and a new entry records the correction. A balance is never stored as a number that can be edited; it is calculated from the full list of entries by a single computation engine, so tenants, landlords and administrators always see the same figure. Engineers call this an append-only ledger. Its practical value is that it can establish not only what someone owes, but how that amount came to be.",
          "Administrative work follows the same reasoning. Permissions are checked on the server rather than trusted to the interface, rent charges are guarded against being recorded twice, and every privileged action is written to an audit log whose entries are chained to one another, so that a missing or altered entry would be evident.",
          "Behind all of it sits a suite of automated tests that runs on every change, with a failing check blocking the merge so that the main branch stays releasable.",
        ],
      },
    ],
    factsLabel: "Engineering highlights",
    facts: [
      {
        figure: "1,101",
        text: "Automated backend tests covering the application and the database beneath it, all passing in the last recorded run.",
      },
      { figure: "11", text: "Administrative capabilities, each enforced on the server and recorded in the audit log." },
    ],
    stack: ["React", "TypeScript", "Laravel 12", "SQLite", "Redis", "Docker", "GitHub Actions"],
    demo: {
      kind: "ledger",
      label: "The principle in practice",
      title: "A balance is not just a number.",
      description: [
        "It is the result of everything that came before it.",
        "The ledger here follows Wyncrest’s rule. Entries are only ever added, and the balance is never stored, only calculated from the entries above it.",
        "Use it to see how the rule handles a payment, a waived fee and an attempt to charge the same month twice.",
      ],
    },
  },
  {
    id: "camp-burnt-gin",
    name: "Camp Burnt Gin",
    kind: "Camp Application & Records System",
    tagline: "Modernizing the administrative operations of a summer camp.",
    description:
      "Camp Burnt Gin is an application and records system that replaced the paper-based administration of a South Carolina Department of Public Health camp for children with special healthcare needs, delivered as a Winthrop University senior capstone.",
    image: campImg,
    when: "2025 to 2026",
    role: "Systems Lead & Client Engagement",
    context: "Winthrop University Senior Capstone",
    headline: "Modernizing the way a camp operates, without losing sight of the people it serves.",
    intro: [
      "Not every engineering problem arrives with a specification. This one arrived as a process that lived mostly on paper and in the memory of the people who ran the camp.",
      "Camp Burnt Gin needed to replace that process with a digital system that made its administrative work easier to manage, without loosening the care owed to the information involved, much of it medical.",
    ],
    sections: [
      {
        heading: "Understanding Before Building",
        body: [
          "As systems lead, I led the university development team working for the client. I ran requirements sessions with the camp director to document a process that had never been written down, turned what we learned into the architecture plan and written specifications the team built against, then broke the work into tasks and assigned ownership.",
          "The resulting application replaced the paper forms with an 11-section online application and brought administrative review, medical records and internal messaging into the same system, with separate working areas for families, administrators and medical reviewers.",
          "Given what those records contain, confidentiality and appropriate access shaped the design throughout: each role reaches only the records it is permitted to see, sensitive information is encrypted, accounts are protected by multifactor authentication, rate limiting and lockout, and every access to protected health information is logged. The application also works in both English and Spanish, so that Spanish-speaking families can apply in their own language.",
        ],
      },
      {
        heading: "Beyond Development",
        body: [
          "Delivering working software was only part of the responsibility.",
          "The application went to production on Linux and AWS EC2 once its 231 automated tests passed. After launch, I supported the live system: reproducing reported issues, tracing them through the logs of the interface, application and database, and confirming each fix.",
        ],
      },
    ],
    factsLabel: "Project highlights",
    facts: [
      { figure: "250+", text: "Applications a year the system was designed to accommodate." },
      { figure: "4", text: "User roles, each with defined responsibilities and access permissions." },
      {
        figure: "Client Delivery",
        text: "Requirements, architecture, development, cloud deployment and production support for a state public health client.",
      },
    ],
    stack: ["React", "TypeScript", "Laravel 12", "PHP 8.3", "MySQL 8", "Nginx", "AWS EC2", "Linux"],
  },
  {
    id: "futureyou",
    name: "FutureYou",
    kind: "Personal Finance & Decision Support",
    tagline: "Exploring the long-term consequences of financial decisions.",
    description:
      "FutureYou lets people change one financial decision and see what it could mean over time. Built alone in 24 hours at the Let’sBuild 26.3 FinTech Hackathon, where it placed fourth of 18 entries.",
    image: futureImg,
    when: "2026",
    role: "Independent Developer & Presenter",
    /* Spelled as supplied by Elton; the CV writes it "LetsBuild 26.3". */
    context: "Let’sBuild 26.3 FinTech Hackathon",
    headline: "A clearer understanding of what today’s financial decisions could mean for tomorrow.",
    intro: [
      "The Let’sBuild 26.3 FinTech Hackathon asked its participants to build software that would help people make better financial decisions.",
      "I entered alone, with 24 hours to conceive, develop and present a working product. FutureYou was my answer: an application in which someone enters their finances, changes a single decision and sees how that change could affect their position over time.",
    ],
    sections: [
      {
        heading: "Who Decides the Numbers",
        body: [
          "The most important architectural decision concerned the role of artificial intelligence.",
          "Every projection is calculated by explicitly defined arithmetic, so the same inputs always produce the same figures, and each figure can be traced to the function that produced it. A language model then reads those results and explains what they mean in plain language.",
          "The model can describe a figure, but it cannot change one. That limit is enforced by the structure of the application rather than by instructions in a prompt. If the model is unavailable, the projections still work; only the commentary is lost.",
          "The separation matters because an explanation benefits from the flexibility of a language model, while a financial calculation needs a basis that is consistent and reproducible. Even so, a projection is only as sound as the figures and assumptions it starts from. FutureYou illustrates consequences; it does not predict them.",
        ],
      },
      {
        heading: "Twenty-Four Hours Later",
        body: [
          "I presented FutureYou at the close of the hackathon, and it finished fourth among 18 entries.",
          "Working within that limit meant deciding early which features were essential, settling on a technical direction and holding to it, and carrying the implementation far enough to demonstrate the idea as a working application.",
        ],
      },
    ],
    factsLabel: "Competition highlights",
    facts: [
      { figure: "4th Place", text: "Among 18 competing entries.", primary: true },
      { figure: "24 Hours", text: "From the initial concept to the final presentation." },
      { figure: "One Developer", text: "Conceived, developed and presented without a team." },
    ],
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "LLM API Integration"],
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
    title: "Architect & Full-Stack Developer",
    when: "2023 to present",
    summary: "An independent product built to help people approach career and educational decisions with greater clarity.",
    points: [
      "Designed and built the product and its architecture",
      "Divided it into independently deployable services with authenticated communication",
      "Kept information consistent across service boundaries",
    ],
  },
  {
    id: "camp-burnt-gin",
    company: "Camp Burnt Gin",
    title: "Systems Lead & Client Engagement",
    when: "2025 to 2026",
    summary:
      "A senior capstone delivered to a South Carolina Department of Public Health camp, replacing its longstanding paper-based administration with a digital application and records system.",
    points: [
      "Led the development team and ran requirements sessions with the camp director",
      "Translated existing administrative processes into a working system",
      "Deployed to AWS EC2 and supported the live system in production",
    ],
  },
  {
    id: "wyncrest",
    company: "Wyncrest",
    title: "Software Engineer",
    when: "2023 to 2025",
    summary:
      "A rental management platform built around the operational and financial responsibilities of landlords, tenants and property administrators.",
    points: [
      "Took responsibility for the technical architecture and implementation",
      "Built a financial ledger in which every transaction stays traceable",
      "Established automated testing, server-side access control and audit logging",
    ],
  },
];
