export const site = {
  name: "Elton Sakyi",
  url: "https://elton-sakyi-portfolio.vercel.app",
  title: "Elton Sakyi, full-stack software engineer",
  description:
    "Full-stack software engineer with an interest in what happens beneath the interface. Selected work: a rental platform whose ledger keeps every balance traceable, a records system delivered to a state public health camp, and a career and education platform in development.",
  email: "eltonsakyi@proton.me",
  mailto: "mailto:eltonsakyi@proton.me?subject=Hello%20Elton",
  linkedin: "https://www.linkedin.com/in/elton-sakyi/",
  github: "https://github.com/Knight-Frost",
  resume: "/Elton_Sakyi_CV.pdf",
  location: "Atlanta, GA",
} as const;

/** The ten tiles in the toolkit grid, in the order the mockup shows them. */
export const toolkit: { name: string; icon: string }[] = [
  { name: "Java", icon: "/icons/java.svg" },
  { name: "Python", icon: "/icons/python.svg" },
  { name: "TypeScript", icon: "/icons/typescript.svg" },
  { name: "React", icon: "/icons/react.svg" },
  { name: "Laravel", icon: "/icons/laravel.svg" },
  { name: "Spring Boot", icon: "/icons/spring.svg" },
  { name: "AWS", icon: "/icons/aws.svg" },
  { name: "Docker", icon: "/icons/docker.svg" },
  { name: "MySQL", icon: "/icons/mysql.svg" },
  { name: "PostgreSQL", icon: "/icons/postgresql.svg" },
];

/** Everything else from the CV's skills section, shown when "View technical skills" is opened. */
export const allSkills: { area: string; items: string }[] = [
  { area: "Languages", items: "TypeScript, JavaScript (ES6+), PHP 8.3, Java 17, Python, SQL, C#, Bash, HTML5, CSS3" },
  {
    area: "Front end",
    items:
      "React (components, hooks, state, forms, routing), TypeScript, Vite, Tailwind CSS, responsive layouts, reusable component libraries, multi-step and multi-role interfaces",
  },
  {
    area: "Back end and architecture",
    items:
      "Laravel 12, Spring Boot, Node.js, Express, REST API design and versioned contracts, independently deployable services, HMAC-SHA256 service-to-service authentication, queued jobs with idempotent retries, multi-source data ingestion pipelines",
  },
  {
    area: "Databases",
    items: "MySQL, PostgreSQL, SQLite, MongoDB, Redis, schema design, indexing, transactions, migrations, append-only records and reconciliation",
  },
  {
    area: "Cloud, DevOps and security",
    items:
      "AWS EC2, RDS, S3, Lambda, CloudWatch, IAM, Docker, Linux, Nginx, PM2, Vercel, GitHub Actions CI/CD with merge gating, PHPUnit, Playwright, server-side role-based access control, MFA, encryption of sensitive data, audit and PHI access logging, rate limiting, RHCSA (EX200) in progress",
  },
  {
    area: "Working with people",
    items:
      "Requirements discovery with non-technical clients, written specifications from undocumented processes, leading a five-person team, production support for live users, English and Akan, interfaces shipped in English and Spanish, Claude Code daily with every generated change reviewed and tested before merge",
  },
];
