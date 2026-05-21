import { experience } from "@/lib/data";
import { SectionHeader } from "./section-header";
import { Reveal } from "./reveal";

export function Experience() {
  return (
    <section
      id="experience"
      aria-label="Experience"
      className="border-b border-border-subtle py-20 sm:py-24"
    >
      <div className="frame">
        <SectionHeader label="Experience" meta={`${experience.length} roles`} />

        <ol className="relative space-y-4">
          {/* Vertical rail on lg+ */}
          <span
            aria-hidden
            className="pointer-events-none absolute left-[88px] top-2 bottom-2 hidden w-px bg-border-subtle lg:block"
          />
          {experience.map((e, i) => (
            <Reveal as="li" key={`${e.title}-${i}`} delay={i * 0.04}>
              <article className="card grid grid-cols-1 gap-4 p-5 sm:p-6 lg:grid-cols-[88px_1fr] lg:gap-8">
                {/* Year column */}
                <div className="relative flex items-baseline lg:items-start">
                  <span className="mono-meta text-fg">{e.when}</span>
                  {/* Rail dot */}
                  <span
                    aria-hidden
                    className="absolute right-[-6px] top-[6px] hidden h-2.5 w-2.5 rounded-full border border-border bg-bg-elevated lg:block"
                  >
                    <span className="absolute inset-[2px] rounded-full bg-accent" />
                  </span>
                </div>

                {/* Content column */}
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="display text-[1.2rem] font-medium leading-tight text-fg sm:text-[1.3rem]">
                      {e.title}
                    </h3>
                    <span className="font-sans text-[12.5px] font-semibold uppercase tracking-[0.14em] text-fg-muted">
                      {e.role}
                    </span>
                  </div>
                  <ul className="flex flex-col gap-1.5">
                    {e.achievements.map((a) => (
                      <li key={a} className="achv">
                        {a}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {e.tags.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
