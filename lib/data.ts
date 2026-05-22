export const profile = {
  name: "Elton Sakyi",
  firstName: "Elton",
  lastName: "Sakyi",
  role: "Software Engineer",
  subRole: "Backend-focused full-stack engineer",
  category: "Fullstack and Systems engineering",
  email: "eltonpaasakyi@gmail.com",
  phone: "(980) 229-3610",
  github: "https://github.com/Knight-Frost",
  linkedin: "https://www.linkedin.com/in/elton-sakyi-baa032343/",
  resumePath: "/Elton_Sakyi_Resume.pdf",
  availability: "Open to full-time roles",
  positioning: "I build the operating layer behind complex platforms.",
  supportingLine:
    "Secure access, clean workflows, trusted records, financial logic, and deployment pipelines designed for real-world use.",
  stackLine:
    "Backend-focused full-stack engineer building Laravel, React, MySQL, and AWS systems where reliability, permissions, and data integrity matter.",
} as const;

/* ──────────────────────────────────────────────────────────────
   Spec / quick facts strip (shown next to the hero)
   ────────────────────────────────────────────────────────────── */
export const spec = [
  { label: "Discipline", value: "Backend · Full-Stack" },
  { label: "Education", value: "B.S. Computer Science · Winthrop" },
  { label: "Stack", value: "Java · PHP · TypeScript · SQL · AWS" },
  { label: "Languages", value: "English · Akan · German" },
  { label: "Availability", value: "Open to full-time roles" },
];

/* ──────────────────────────────────────────────────────────────
   Professional Summary — positioning headline + 4-card highlight grid
   ────────────────────────────────────────────────────────────── */
export const summary = {
  headline:
    "Full-stack software engineer focused on backend platforms where reliability, permissions, and data integrity matter.",
  cards: [
    {
      key: "Shipped",
      title: "Camp Burnt Gin",
      body: "Four-role camp operations platform on Laravel + React + AWS, covering 12+ feature modules from intake through audit logging.",
    },
    {
      key: "Architecting",
      title: "Nexus",
      body: "Ghana-focused property rental platform with double-entry-style ledgers and Stripe-style payment primitives.",
    },
    {
      key: "Founder of",
      title: "Pathfinder-X",
      body: "Career and education decision-support platform built on a modular API-first backend with public data integrations.",
    },
    {
      key: "Production",
      title: "Deploy & Harden",
      body: "AWS EC2 behind Nginx and PHP-FPM, PM2 + GitHub Actions CI/CD, OWASP-hardened APIs with JWT, RBAC, and audit logging.",
    },
  ],
};

/* ──────────────────────────────────────────────────────────────
   Engineering Focus — 8 panels with title + 1-sentence body
   ────────────────────────────────────────────────────────────── */
export const focus = [
  {
    title: "Backend Systems",
    body: "Services, schemas, and APIs designed to behave consistently from the first user to the thousandth.",
  },
  {
    title: "Role-Based Access Control",
    body: "Modeling permission boundaries early so a system stays trustworthy as more roles are added over time.",
  },
  {
    title: "Workflow Platforms",
    body: "Multi-step user flows across intake, review, and approval, built across role boundaries with clean state.",
  },
  {
    title: "Audit & Data Integrity",
    body: "Append-only logs, immutable records, and reconciliation paths so changes stay traceable and recoverable.",
  },
  {
    title: "Financial Logic",
    body: "Ledger-style transactions, Stripe-style payment primitives, and traceable balances for systems that handle money.",
  },
  {
    title: "Deployment & Operations",
    body: "AWS EC2 behind Nginx with PHP-FPM or PM2, environment-scoped configuration, and CI/CD via GitHub Actions.",
  },
  {
    title: "API Integrations",
    body: "External data sources brought in through dedicated ingestion routines, request-level validation, and normalized schemas.",
  },
  {
    title: "Security Hardening",
    body: "JWT and bcrypt, RBAC with per-resource ownership, helmet/CSP/HSTS, CORS allowlisting, rate limiting, input sanitization.",
  },
];

/* ──────────────────────────────────────────────────────────────
   Technical Skills — 7 categorized clusters
   ────────────────────────────────────────────────────────────── */
export const skills = [
  {
    category: "Languages",
    items: [
      "Java",
      "PHP",
      "TypeScript",
      "JavaScript",
      "C++",
      "C#",
      "SQL",
      "MIPS Assembly",
      "HTML",
      "CSS",
    ],
  },
  {
    category: "Backend",
    items: [
      "Laravel",
      "Node / Express",
      "REST APIs",
      "Service layers",
      "Migrations & seeders",
      "Eloquent",
      "Composer",
    ],
  },
  {
    category: "Frontend",
    items: ["React", "Vite", "React Router", "Component architecture", "HTML / CSS"],
  },
  {
    category: "Databases",
    items: [
      "MySQL",
      "MongoDB",
      "Mongoose",
      "Normalized schemas",
      "Indexes & query tuning",
      "Joins, grouping, subqueries",
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      "AWS EC2",
      "AWS RDS",
      "AWS IAM + MFA",
      "Nginx",
      "PHP-FPM",
      "PM2",
      "Vercel",
      "GitHub Actions",
    ],
  },
  {
    category: "Security & Architecture",
    items: [
      "RBAC",
      "JWT + bcrypt",
      "Helmet / CSP / HSTS",
      "CORS allowlisting",
      "Rate limiting",
      "Audit logging",
      "Stripe-style payments",
      "OWASP hardening",
    ],
  },
  {
    category: "Tools",
    items: [
      "Git / GitHub",
      "Postman",
      "VS Code",
      "IntelliJ",
      "Eclipse",
      "Visual Studio",
      "MySQL Workbench",
      "SQLTools",
      "Wireshark",
    ],
  },
];

/* ──────────────────────────────────────────────────────────────
   Projects
   ────────────────────────────────────────────────────────────── */
export type ProjectStatus = "Shipped" | "In Progress" | "Concept" | "Academic";

export type Project = {
  slug: string;
  name: string;
  category: string;
  year: string;
  status: ProjectStatus;
  role: string;
  summary: string;
  problem: string;
  whatBuilt: string;
  features: string[];
  engineeringValue: string;
  stack: string[];
  flagship?: boolean;
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "camp-burnt-gin",
    name: "Camp Burnt Gin Application System",
    category: "Healthcare Operations · Multi-Role Platform",
    year: "2026",
    status: "Shipped",
    role: "Full-Stack Developer · Systems Engineer",
    flagship: true,
    summary:
      "A four-role camp operations platform handling digital and paper applications, medical records, and document compliance end-to-end.",
    problem:
      "A medically-attended summer camp needed one system to absorb every workflow (applicants, admins, super admins, and medical providers) without dropping a single record, signature, or compliance check.",
    whatBuilt:
      "A full-stack Laravel 12 + React/TypeScript + MySQL platform with role-isolated workflows, 12+ feature modules, and end-to-end medical document handling, deployed on AWS EC2 behind Nginx and PHP-FPM.",
    features: [
      "Four user-role workflows: Applicant, Admin, Super Admin, Medical Provider, enforced via Laravel policies and session-scoped access control",
      "12+ feature modules: application intake, camper records, medical records, document review, messaging, notifications, dashboards, reporting, audit logging",
      "Unified digital and paper application intake into a single camper record with per-role compliance recognition",
      "End-to-end engineering across migrations, Eloquent models, policies, controllers, API resources, validation, and React/TypeScript views",
      "Production deployments on AWS EC2 (Nginx, PHP-FPM, MySQL) with Vercel previews and environment-scoped configuration",
    ],
    engineeringValue:
      "Real users, real medical data, real consequences. The platform enforces RBAC at every boundary, audits every state transition, and reconciles two distinct intake channels into one trustworthy camper record.",
    stack: [
      "Laravel 12",
      "React",
      "TypeScript",
      "MySQL",
      "AWS EC2",
      "Nginx",
      "PHP-FPM",
      "Vercel",
      "GitHub",
    ],
  },
  {
    slug: "nexus",
    name: "Nexus",
    category: "PropTech · Financial Workflow Platform",
    year: "2026",
    status: "In Progress",
    role: "Backend Architect · Lead Developer",
    summary:
      "A Ghana-focused property rental platform with full lease lifecycle modeling and double-entry-style ledger tracking for rent, payments, balances, and fees.",
    problem:
      "Property managers in emerging markets juggle leases, rent, fees, and disputes across spreadsheets and chat, losing money and trust to bookkeeping drift.",
    whatBuilt:
      "A backend-heavy Laravel + MySQL platform covering the full lease lifecycle, a double-entry-style ledger, four-role RBAC, and five modular backend services behind isolated service layers.",
    features: [
      "Lease lifecycle from listing → application → active lease → renewal / end on a normalized MySQL schema designed for transactional integrity",
      "Double-entry-style ledger for rent charges, payments, balances, and fees with immutable transaction records and append-only audit logs",
      "Four-role RBAC (landlord, tenant, property manager, admin) enforced at the policy and controller layers via Laravel gates",
      "Five modular backend services (property, tenant, lease, payment, reporting) each isolated behind its own service layer",
      "Analytics-ready schema with indexed foreign keys supporting five reporting workloads without a separate warehouse",
      "Payment flows modeled on Stripe-style primitives: intent → charge → settlement",
    ],
    engineeringValue:
      "Financial systems can't 'mostly work.' Every charge, payment, and balance is reconciled with traceable, auditable records. The posture a payments processor would demand.",
    stack: [
      "Laravel",
      "MySQL",
      "REST APIs",
      "RBAC",
      "Stripe-style payments",
      "Service-layer architecture",
    ],
  },
  {
    slug: "pathfinder-x",
    name: "Pathfinder-X",
    category: "Career & Education Data Platform",
    year: "2025",
    status: "In Progress",
    role: "Founder · Lead Developer",
    summary:
      "A career and education decision-support platform built on a modular API-first backend, a normalized relational schema, and clean integration of public data sources.",
    problem:
      "Career and education-related information lives across multiple disconnected public sources, without a clean, well-modeled surface to query, normalize, or build reliably on top of.",
    whatBuilt:
      "A modular API-first Laravel backend with a normalized MySQL schema, per-domain REST endpoints, request-level validation, and dedicated ingestion routines for external public data sources.",
    features: [
      "Modular API-first Laravel backend with normalized MySQL schemas and per-domain REST endpoints",
      "Request-level validation, ownership checks, and Postman-driven endpoint testing",
      "Service-layer isolation between data, logic, and presentation for safer iteration and pluggable consumers",
      "Clean integration of external public data sources via dedicated ingestion routines and schema normalization",
      "Architected for future career/education matching logic without coupling consumer code to the underlying model",
    ],
    engineeringValue:
      "An exercise in disciplined backend architecture: normalized schema design, service-layer logic, validated REST endpoints, and structured public-data integration, built for maintainability and scale.",
    stack: [
      "Laravel",
      "MySQL",
      "REST APIs",
      "Public data integrations",
      "Postman",
      "GitHub",
    ],
  },
  {
    slug: "time-loop-snake",
    name: "Time Loop Snake",
    category: "MERN · Hardened API · Original Game",
    year: "2026",
    status: "Shipped",
    role: "Full-Stack Developer",
    summary:
      "A MERN platform built around a Canvas-based Snake game with a deterministic 14-second time-loop mechanic, served by a hardened Express REST API on AWS.",
    problem:
      "Most full-stack demos skip the unglamorous parts: real authentication, real CI/CD, real reverse proxying. This project was built to exercise all of them on a single deployable.",
    whatBuilt:
      "A React 18 SPA + Express 4 REST API + MongoDB Atlas system deployed on AWS EC2 behind Nginx with PM2 supervision and GitHub Actions CI/CD on push to main.",
    features: [
      "Deterministic 14-second time-loop mechanic via client-side move-history snapshots and a shared render loop",
      "Secured Express REST API with JWT auth, bcrypt (12 rounds), RBAC, and per-resource ownership checks",
      "Public leaderboard and admin user/score panel layered over authenticated score submission",
      "MongoDB Atlas via Mongoose 8 with schema validators and compound indexes for leaderboard-query performance",
      "Hardened against common OWASP classes: helmet, CSP, HSTS, CORS allowlisting, IP rate limiting, NoSQL-injection sanitization, 10kb body limit",
      "AWS EC2 (Ubuntu) deployment behind Nginx with HTTPS and PM2 supervision, released via GitHub Actions CI/CD",
    ],
    engineeringValue:
      "Production hygiene on a small surface: real auth, real RBAC, real hardening, real CI/CD. The clearest demonstration of how I deploy.",
    stack: [
      "React 18",
      "Node 20",
      "Express 4",
      "MongoDB Atlas",
      "Mongoose 8",
      "AWS EC2",
      "Nginx",
      "PM2",
      "GitHub Actions",
    ],
  },
  {
    slug: "future-you",
    name: "FutureYou",
    category: "Hackathon · Personal Finance Decision Engine",
    year: "2026",
    status: "Concept",
    role: "Builder · Presenter",
    summary:
      "A personal-finance decision engine modeling the decision → consequence → action loop, built and presented end-to-end at a hackathon.",
    problem:
      "Most finance apps tell users where their money went. They rarely show users where a single decision would take them.",
    whatBuilt:
      "A React/Vite frontend and Laravel/PHP backend that let users simulate financial choices and view projected effects across four axes: savings, debt, goal progress, and long-term net position.",
    features: [
      "React/Vite frontend for rapid what-if exploration with real-time feedback",
      "Projected effects across four dimensions: savings, debt, goal progress, long-term net position",
      "Dual-layer insight engine pairing deterministic rule-based calculations with natural-language explanations",
      "Built and presented end-to-end under hackathon constraints",
    ],
    engineeringValue:
      "Product thinking applied to a hard UX problem: making the long-term consequences of small financial choices legible without dumbing them down.",
    stack: ["React / Vite", "Laravel / PHP", "REST APIs"],
  },
  {
    slug: "compiler",
    name: "Partial Compiler for a Pascal-subset Language",
    category: "Systems Programming · Language Processing",
    year: "Coursework",
    status: "Academic",
    role: "Solo Builder",
    summary:
      "A partial compiler in C that translates a Pascal-subset language into pseudo-assembly via a front-end pipeline of lexical analysis, parsing, and code emission.",
    problem:
      "Web frameworks abstract a lot. To trust the abstractions, you have to know what's underneath: lexers, grammars, and code generation.",
    whatBuilt:
      "A Lex + YACC + C front-end pipeline that tokenizes, parses, and emits pseudo-assembly for a Pascal-subset grammar.",
    features: [
      "Lex lexical analyzer with regex rules across six token classes (keywords, identifiers, numeric literals, operators, assignment symbols, invalid characters)",
      "YACC context-free grammar covering assignments, arithmetic with precedence handling, while loops, and if-then / if-then-else conditionals",
      "Parse structure feeding pseudo-assembly emission",
      "Syntax validation with line-number-tagged error reporting for clear diagnostic feedback at compile time",
    ],
    engineeringValue:
      "CS rigor on the layer beneath every framework I use. Built to understand, not to ship.",
    stack: ["Lex", "YACC", "C", "Regular Expressions", "Context-Free Grammars"],
  },
];

/* ──────────────────────────────────────────────────────────────
   Experience timeline
   ────────────────────────────────────────────────────────────── */
export const experience = [
  {
    when: "2026",
    title: "Camp Burnt Gin Application System",
    role: "Full-Stack Developer · Systems Engineer",
    achievements: [
      "Shipped a four-role camp management platform serving 12+ feature modules on Laravel 12 + React/TypeScript + MySQL.",
      "Engineered role-isolated workflows enforced via Laravel policies and session-scoped access control.",
      "Improved reliability across 5+ critical workflows by auditing frontend/backend contract mismatches.",
      "Operated production deployments on AWS EC2 with Nginx, PHP-FPM, and Vercel previews.",
    ],
    tags: ["Laravel", "React", "TypeScript", "MySQL", "AWS"],
  },
  {
    when: "2026",
    title: "Nexus: Property Rental & Financial Workflow Platform",
    role: "Backend Architect · Lead Developer",
    achievements: [
      "Architecting a four-role RBAC system across landlord, tenant, property manager, and admin.",
      "Designed a double-entry-style ledger for rent charges, payments, balances, and fees with append-only audit logs.",
      "Built five modular backend services (property, tenant, lease, payment, reporting) behind isolated service layers.",
      "Modeled payment flows on Stripe-style primitives: intent → charge → settlement.",
    ],
    tags: ["Laravel", "MySQL", "RBAC", "Payments"],
  },
  {
    when: "2026",
    title: "Time Loop Snake",
    role: "Full-Stack Developer",
    achievements: [
      "Designed and shipped a MERN game platform with a deterministic 14-second time-loop mechanic.",
      "Implemented a hardened Express REST API with JWT, bcrypt, RBAC, and per-resource ownership checks.",
      "Hardened the API against common OWASP attack classes: helmet, CSP, HSTS, CORS, rate limiting.",
      "Released through GitHub Actions CI/CD to AWS EC2 behind Nginx with PM2 supervision.",
    ],
    tags: ["MERN", "AWS", "CI/CD", "Security"],
  },
  {
    when: "2026",
    title: "FutureYou (Hackathon)",
    role: "Builder · Presenter",
    achievements: [
      "Built and presented a personal-finance decision engine end-to-end at a hackathon.",
      "Designed a React/Vite frontend simulating financial choices across four projected dimensions.",
      "Architected a dual-layer insight engine combining rule-based math with natural-language explanations.",
    ],
    tags: ["React", "Laravel", "Product"],
  },
  {
    when: "2025",
    title: "Pathfinder-X",
    role: "Founder · Lead Developer",
    achievements: [
      "Designing a career and education decision-support platform on a modular API-first Laravel backend.",
      "Built a normalized relational schema and per-domain REST endpoints with request-level validation.",
      "Integrated external public data sources through dedicated ingestion routines and schema normalization.",
    ],
    tags: ["Laravel", "Backend Architecture", "API Integration"],
  },
];

/* ──────────────────────────────────────────────────────────────
   Education
   ────────────────────────────────────────────────────────────── */
export const education = [
  {
    school: "Winthrop University",
    degree: "B.S. Computer Science · Minor in Chemistry",
    location: "Rock Hill, SC",
    coursework: [
      "Algorithm Analysis & Data Structures",
      "Software Engineering",
      "Advanced Programming",
      "Computer Architecture",
      "Operating Systems",
      "Database Processing",
      "Cloud Computing",
      "Network Processing",
      "Discrete Mathematics",
      "Calculus I & II",
    ],
  },
  {
    school: "University of South Carolina Lancaster",
    degree: "Associate in Science",
    location: "Lancaster, SC",
    coursework: null,
  },
];

/* ──────────────────────────────────────────────────────────────
   Writing & Research
   ────────────────────────────────────────────────────────────── */
export const writing = [
  {
    title:
      "Digital Dependency: Cognitive and Neurological Consequences of Technology Use",
    where: "CSCI 327 Research Paper · Winthrop University",
    date: "Feb 2025",
    note: "Synthesizes findings on how prolonged digital technology use shapes attention, working memory, and long-term brain-health markers.",
  },
  {
    title:
      "Ethical Responsibilities of Technology Corporations in the Digital Age",
    where: "CSCI 327 Research Paper · Winthrop University",
    date: "Apr 2025",
    note: "Examines persuasive design, data collection, addictive UX, user autonomy, digital well-being, and corporate governance, framed as responsibilities.",
  },
];

/* ──────────────────────────────────────────────────────────────
   Languages (small side panel)
   ────────────────────────────────────────────────────────────── */
export const languages = [
  { name: "English", level: "Native bilingual" },
  { name: "Akan", level: "Native bilingual" },
  { name: "German", level: "Working proficiency" },
];
