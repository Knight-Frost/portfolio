import { education, languages } from "@/lib/data";
import { SectionHeader } from "./section-header";
import { Reveal } from "./reveal";

export function Education() {
  return (
    <section
      id="education"
      aria-label="Education"
      className="border-b border-border-subtle py-20 sm:py-24"
    >
      <div className="frame">
        <SectionHeader
          label="Education"
          meta={`${education.length} institutions`}
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
          {/* Education list */}
          <div className="grid grid-cols-1 gap-4">
            {education.map((edu, i) => (
              <Reveal key={edu.school} delay={i * 0.05}>
                <article className="card-strong overflow-hidden">
                  <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-border-subtle px-5 py-3 sm:px-6">
                    <h3 className="display text-[1.2rem] font-medium leading-tight text-fg sm:text-[1.3rem]">
                      {edu.school}
                    </h3>
                    <span className="mono-meta">{edu.location}</span>
                  </div>
                  <div className="flex flex-col gap-4 p-5 sm:p-6">
                    <p className="font-sans text-[14px] text-fg">
                      {edu.degree}
                    </p>
                    {edu.coursework && (
                      <div className="flex flex-col gap-2">
                        <span className="mono-meta">Relevant coursework</span>
                        <ul className="flex flex-wrap gap-1.5">
                          {edu.coursework.map((c) => (
                            <li key={c} className="chip">
                              {c}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Languages panel */}
          <Reveal className="card flex flex-col gap-5 p-6 sm:p-7">
            <span className="mono-meta">Languages</span>
            <ul className="flex flex-col">
              {languages.map((l, i) => (
                <li
                  key={l.name}
                  className={`grid grid-cols-[1fr_auto] items-baseline gap-3 py-3 ${
                    i < languages.length - 1
                      ? "border-b border-border-subtle"
                      : ""
                  }`}
                >
                  <span className="text-[15px] font-medium text-fg">
                    {l.name}
                  </span>
                  <span className="mono-meta">{l.level}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
