import { projects, type Project } from "@/lib/data";
import { SectionHeader } from "./section-header";
import { Reveal } from "./reveal";

export function Projects() {
  const flagship = projects.find((p) => p.flagship);
  const rest = projects.filter((p) => !p.flagship);
  // Split rest: first 4 in 2-col grid, last one (compiler) as a full-width compact row
  const grid = rest.slice(0, 4);
  const compact = rest.slice(4);

  return (
    <section
      id="work"
      aria-label="Featured projects"
      className="border-b border-border-subtle py-20 sm:py-28"
    >
      <div className="frame">
        <SectionHeader
          label="Featured Projects"
          meta={`${projects.length} entries`}
        />

        {/* Flagship — Camp Burnt Gin */}
        {flagship && <FlagshipCard project={flagship} />}

        {/* Supporting 2-col grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {grid.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05}>
              <SupportCard project={p} />
            </Reveal>
          ))}
        </div>

        {/* Compact row(s) — academic / smaller entries */}
        {compact.length > 0 && (
          <div className="mt-6 flex flex-col gap-3">
            {compact.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.05}>
                <CompactCard project={p} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────
   StatusBadge
   ────────────────────────────────────────────────────────────── */
function StatusBadge({ status }: { status: Project["status"] }) {
  const cls =
    status === "Shipped"
      ? "badge-shipped"
      : status === "In Progress"
      ? "badge-progress"
      : "badge-concept";
  return (
    <span className={cls}>
      <span className="inline-block h-1 w-1 rounded-full bg-current" />
      {status}
    </span>
  );
}

/* ──────────────────────────────────────────────────────────────
   Flagship — wide, dense, structured panels
   ────────────────────────────────────────────────────────────── */
function FlagshipCard({ project }: { project: Project }) {
  return (
    <Reveal>
      <article className="card-strong relative overflow-hidden">
        {/* Top band */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-border-subtle px-6 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <span className="mono-meta">Flagship</span>
            <span className="text-fg-dim">·</span>
            <span className="mono-meta">{project.category}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="mono-meta">{project.year}</span>
            <StatusBadge status={project.status} />
          </div>
        </div>

        {/* Header: name + role */}
        <div className="px-6 pt-7 sm:px-8 sm:pt-9">
          <h3 className="display text-[1.75rem] font-medium leading-tight text-fg sm:text-[2.1rem]">
            {project.name}
          </h3>
          <p className="mt-2 font-sans text-[13px] font-semibold uppercase tracking-[0.14em] text-fg-muted">
            {project.role}
          </p>
          <p className="mt-5 max-w-[68ch] text-balance text-[16px] leading-snug text-fg sm:text-[17px]">
            {project.summary}
          </p>
        </div>

        {/* Three structured panels: Problem / What I built / Engineering value */}
        <div className="mt-7 grid grid-cols-1 gap-px overflow-hidden border-t border-border-subtle bg-border-subtle sm:grid-cols-3">
          <Panel label="Problem" body={project.problem} />
          <Panel label="What I built" body={project.whatBuilt} />
          <Panel label="Engineering value" body={project.engineeringValue} />
        </div>

        {/* Key features */}
        <div className="px-6 pt-7 sm:px-8">
          <span className="mono-meta">Key features</span>
          <ul className="mt-3 grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
            {project.features.map((f) => (
              <li key={f} className="achv">
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Stack */}
        <div className="flex flex-wrap items-center gap-2 border-t border-border-subtle px-6 py-5 sm:px-8 sm:py-6">
          <span className="mono-meta mr-2">Stack</span>
          {project.stack.map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
        </div>
      </article>
    </Reveal>
  );
}

function Panel({ label, body }: { label: string; body: string }) {
  return (
    <div className="bg-bg-elevated p-6 sm:p-7">
      <span className="mono-meta">{label}</span>
      <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">{body}</p>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────
   Supporting card — compact dossier entry
   ────────────────────────────────────────────────────────────── */
function SupportCard({ project }: { project: Project }) {
  return (
    <article className="card-strong flex h-full flex-col">
      {/* Top band */}
      <div className="flex items-center justify-between border-b border-border-subtle px-5 py-3">
        <span className="mono-meta">{project.year}</span>
        <StatusBadge status={project.status} />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <span className="mono-meta">{project.category}</span>
        <h3 className="display mt-2 text-[1.4rem] font-medium leading-tight text-fg sm:text-[1.55rem]">
          {project.name}
        </h3>
        <p className="mt-1 font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-fg-muted">
          {project.role}
        </p>
        <p className="mt-4 text-[14.5px] leading-snug text-fg">
          {project.summary}
        </p>

        {/* Compact features list — top 3 */}
        <ul className="mt-5 flex flex-col gap-1.5">
          {project.features.slice(0, 3).map((f) => (
            <li key={f} className="achv text-[13.5px]">
              {f}
            </li>
          ))}
        </ul>

        {/* Spacer to push stack to the bottom */}
        <div className="flex-1" />

        {/* Stack chips */}
        <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border-subtle pt-4">
          {project.stack.slice(0, 6).map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

/* ──────────────────────────────────────────────────────────────
   Compact row — full-width but dense (academic / earlier)
   ────────────────────────────────────────────────────────────── */
function CompactCard({ project }: { project: Project }) {
  return (
    <article className="card grid grid-cols-1 items-start gap-4 p-5 sm:grid-cols-[160px_1fr_auto] sm:gap-6 sm:p-6">
      <div className="flex flex-col gap-2">
        <span className="mono-meta">{project.year}</span>
        <StatusBadge status={project.status} />
      </div>
      <div className="flex flex-col gap-2">
        <span className="mono-meta">{project.category}</span>
        <h3 className="display text-[1.2rem] font-medium leading-tight text-fg sm:text-[1.3rem]">
          {project.name}
        </h3>
        <p className="text-[13.5px] leading-relaxed text-fg-muted">
          {project.summary}
        </p>
      </div>
      <div className="flex flex-wrap gap-1.5 sm:max-w-[260px] sm:justify-end">
        {project.stack.map((s) => (
          <span key={s} className="chip">
            {s}
          </span>
        ))}
      </div>
    </article>
  );
}
