/**
 * Data for the four interactive modules.
 *
 * These are deliberately *models*, not production dumps -- each panel carries a
 * disclaimer in the UI saying so. The permission matrix and the ledger entries
 * are simplified from the real policy layer; the Pathfinder-X panel shows the
 * shape of the query path and shows no figures at all, because inventing
 * numbers for a data product would undercut the whole argument.
 */

import { NEGATIVE, POSITIVE } from "@/lib/tokens";

/* ---------------------------------------------------------------- Camp ---- */

export type RoleId = "applicant" | "admin" | "super" | "provider";

/** The verbs that count as a granted capability rather than a read or a block. */
const GRANTED = ["edit", "write", "manage", "submit", "advance", "review"];

export function accessChip(access: string): { bg: string; fg: string } {
  if (access === "blocked") return { bg: "rgba(232,143,122,0.14)", fg: NEGATIVE };
  if (GRANTED.includes(access)) return { bg: "rgba(111,203,159,0.16)", fg: POSITIVE };
  return { bg: "rgba(242,239,233,0.08)", fg: "rgba(242,239,233,0.7)" };
}

export type Role = {
  id: RoleId;
  name: string;
  accent: string;
  summary: string;
  status: string;
  /** The audit-log verb written when this role opens the record. */
  action: string;
  rows: [label: string, access: string][];
};

/** Non-empty by construction, so `ROLES[0]` is a valid fallback. */
export const ROLES: readonly [Role, ...Role[]] = [
  {
    id: "applicant",
    name: "Applicant",
    accent: "#6fcb9f",
    summary: "Sees only their own application, and only the parts they are responsible for.",
    status: "Submitted · awaiting review",
    action: "own record viewed",
    rows: [
      ["Own contact details", "edit"],
      ["Application status", "read"],
      ["Medical form (own)", "submit"],
      ["Provider notes", "blocked"],
      ["Audit trail", "blocked"],
      ["Admin roster", "blocked"],
    ],
  },
  {
    id: "admin",
    name: "Admin",
    accent: "#f5c452",
    summary: "Moves applications through intake and review. Reads clinical detail for oversight, but cannot make a clinical decision.",
    status: "Under review · documents complete",
    action: "status advanced",
    rows: [
      ["Applicant contact details", "read"],
      ["Application status", "advance"],
      ["Medical form", "read"],
      ["Clinical override", "blocked"],
      ["Audit trail", "blocked"],
      ["Admin roster", "blocked"],
    ],
  },
  {
    id: "super",
    name: "Super Admin",
    accent: "#4fc8f0",
    summary: "Governs who holds which role, and is the only role that can read the audit trail.",
    status: "Under review · roles assigned",
    action: "roster viewed, audit trail read",
    // Accurate to the code: super_admin passes every Medical policy via isAdmin(),
    // so it does read clinical data. What it uniquely holds is the audit trail,
    // which is gated at role:super_admin.
    rows: [
      ["Applicant contact details", "read"],
      ["Application status", "read"],
      ["Medical form", "read"],
      ["Clinical override", "authorize"],
      ["Audit trail", "read"],
      ["Admin roster", "manage"],
    ],
  },
  {
    id: "provider",
    name: "Medical Provider",
    accent: "#e88f7a",
    summary: "Reads and clears the medical file, but only while the camper is active. Nothing about camp administration.",
    status: "Medically cleared · session 3",
    action: "medical file read",
    rows: [
      ["Applicant contact details", "limited"],
      ["Application status", "read"],
      ["Medical form", "review"],
      ["Clinical override", "authorize"],
      ["Audit trail", "blocked"],
      ["Admin roster", "blocked"],
    ],
  },
];

export const AUDIT_EMPTY = "No access recorded yet. Switch role to write an entry.";
export const AUDIT_MAX = 3;

/* ------------------------------------------------------------ Wyncrest ---- */

export type LedgerKind = "charge" | "payment" | "alloc" | "rejected" | "reversal" | "audit";

export const LEDGER_KIND_COLOR: Record<LedgerKind, string> = {
  charge: "#f2a93b",
  payment: "#8fd6b4",
  alloc: "#4fc8f0",
  rejected: "#e88f7a",
  reversal: "#f5c452",
  audit: "rgba(242,239,233,0.7)",
};

export type LedgerStep = {
  short: string;
  name: string;
  title: string;
  body: string;
  row: { kind: LedgerKind; detail: string; amount: string; balance: string };
};

/** Non-empty by construction, so `LEDGER[0]` is a valid fallback. */
export const LEDGER: readonly [LedgerStep, ...LedgerStep[]] = [
  {
    short: "Obligation",
    name: "Obligation raised",
    title: "July rent becomes an obligation",
    body: "A charge is written against the tenancy. It is an event, not a mutable balance field.",
    row: { kind: "charge", detail: "July rent · unit 4B", amount: "+1,800.00", balance: "1,800.00" },
  },
  {
    short: "Payment",
    name: "Payment captured",
    title: "An offline transfer is captured",
    body: "Cash and bank transfers are recorded with their reference. The money exists in the system before anyone decides what it settles.",
    row: { kind: "payment", detail: "Mobile transfer · ref GH-77421", amount: "−1,800.00", balance: "1,800.00" },
  },
  {
    short: "Allocation",
    name: "Allocation",
    title: "The payment is allocated",
    body: "Allocation is its own entry, so a single payment can be split across obligations and still be traced.",
    row: { kind: "alloc", detail: "Applied to July obligation", amount: "1,800.00", balance: "0.00" },
  },
  {
    short: "Duplicate",
    name: "Duplicate rejected",
    title: "The same transfer arrives twice",
    body: "The reference has been seen, so the second capture is refused at the boundary instead of corrected later.",
    row: { kind: "rejected", detail: "Duplicate of ref GH-77421", amount: "n/a", balance: "0.00" },
  },
  {
    short: "Reversal",
    name: "Reversal",
    title: "A late fee is waived",
    body: "The original fee is not edited. A reversal entry points at it, so both the charge and the decision survive.",
    row: { kind: "reversal", detail: "Waives late fee · reverses #4471", amount: "−150.00", balance: "−150.00" },
  },
  {
    short: "Audit",
    name: "Reconciled",
    title: "Reconciled and audit-ready",
    body: "Every figure walks back to the event that caused it. That is what makes a disputed balance answerable.",
    row: { kind: "audit", detail: "Reconciled · credit carried forward", amount: "n/a", balance: "−150.00" },
  },
];

/* --------------------------------------------------------- Pathfinder-X ---- */

export type MajorId = "cs" | "nursing" | "chem";

type Major = { id: MajorId; name: string; q: string };

/** Non-empty by construction, so `MAJORS[0]` is a valid fallback. */
export const MAJORS: readonly [Major, ...Major[]] = [
  { id: "cs", name: "Computer Science", q: "If I major in Computer Science, what am I walking into?" },
  { id: "nursing", name: "Nursing", q: "If I major in Nursing, what am I walking into?" },
  { id: "chem", name: "Chemistry", q: "If I major in Chemistry, what am I walking into?" },
];

export const SOURCE_COLOR: Record<string, string> = {
  "O*NET": "#4fc8f0",
  "BLS OES": "#f5c452",
  "BLS projections": "#f2a93b",
  "College Scorecard": "#8fd6b4",
};

export const DOMAINS: Record<MajorId, [domain: string, source: string, note: string][]> = {
  cs: [
    ["Majors", "College Scorecard", "CIP code 11 resolved to the programs that actually award it."],
    ["Careers", "O*NET", "Occupations mapped from the major, not from job-title guesswork."],
    ["Skills", "O*NET", "Tasks and tools per occupation, deduplicated across related codes."],
    ["Salaries", "BLS OES", "Wage distribution by occupation and area, kept as ranges."],
    ["Job demand", "BLS projections", "Ten-year outlook joined on the same occupation code."],
    ["Outcomes", "College Scorecard", "Completion, debt and earnings for that program by institution."],
  ],
  nursing: [
    ["Majors", "College Scorecard", "CIP code 51.38 and its licensure-bearing programs."],
    ["Careers", "O*NET", "Registered nursing and its specialisations as distinct codes."],
    ["Skills", "O*NET", "Clinical tasks separated from credentialing requirements."],
    ["Salaries", "BLS OES", "Wages by setting and metropolitan area."],
    ["Job demand", "BLS projections", "Outlook weighted by regional employment base."],
    ["Outcomes", "College Scorecard", "Program debt against first-year earnings."],
  ],
  chem: [
    ["Majors", "College Scorecard", "CIP code 40.05 across bachelor and graduate levels."],
    ["Careers", "O*NET", "Lab, industrial and research paths kept separate."],
    ["Skills", "O*NET", "Instrumentation and analysis tasks by occupation."],
    ["Salaries", "BLS OES", "Wages split by industry rather than averaged."],
    ["Job demand", "BLS projections", "Outlook flagged where graduate study is assumed."],
    ["Outcomes", "College Scorecard", "Earnings dispersion for the program, not the field."],
  ],
};

/* ----------------------------------------------------------- FutureYou ---- */

/** The stand-in scenario the simulator runs. Labelled "sample scenario" in the UI. */
export const SCENARIO = {
  balance: 6400,
  apr: 0.189,
  ret: 0.07,
  /** Number of bars in the growth sparkline. */
  bars: 14,
} as const;

export const SLIDERS = {
  surplus: { min: 150, max: 1400, step: 50, default: 600 },
  split: { min: 0, max: 100, step: 5, default: 60 },
  years: { min: 3, max: 30, step: 1, default: 15 },
} as const;
