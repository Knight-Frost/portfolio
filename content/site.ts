export const site = {
  name: "Elton Sakyi",
  url: "https://elton-sakyi-portfolio.vercel.app",
  title: "Elton Sakyi, full-stack software engineer",
  description:
    "Full-stack software engineer with an interest in what happens beneath the interface. Selected work: a rental platform whose ledger keeps every balance traceable, a records system delivered to an external client, and a career and education platform in development.",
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
  { area: "Languages", items: "Java 17, Python, TypeScript, JavaScript (ES6+), C#, PHP 8.3, SQL, Bash, HTML5, CSS3" },
  {
    area: "Backend and architecture",
    items:
      "Spring Boot, Laravel 12, Node.js, Express, REST API design and versioned contracts, independently deployable services, HMAC-SHA256 service-to-service authentication, queued jobs with idempotent retries, data ingestion pipelines",
  },
  { area: "Frontend", items: "React, TypeScript, Vite, Tailwind CSS, multi-step and multi-role interfaces, reusable component libraries" },
  {
    area: "Databases",
    items: "MySQL, PostgreSQL, SQLite, MongoDB, Redis, schema design, indexing, transactions, migrations, append-only records and reconciliation",
  },
  {
    area: "Cloud, DevOps and testing",
    items:
      "AWS EC2, RDS, S3, Lambda, CloudWatch, IAM, Docker, Linux, Nginx, PHP-FPM, PM2, Vercel, GitHub Actions CI/CD with merge gating, PHPUnit, Playwright, RHCSA (EX200) in progress",
  },
  {
    area: "Security and AI tooling",
    items:
      "Server-side role and capability access control, IDOR prevention, MFA, rate limiting, encryption of sensitive data, audit logging, Claude Code as a daily development tool, with every generated change reviewed and tested before merge",
  },
];
