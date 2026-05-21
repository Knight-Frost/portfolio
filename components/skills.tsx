import { skills } from "@/lib/data";
import { SectionHeader } from "./section-header";
import { Reveal } from "./reveal";

export function Skills() {
  const totalItems = skills.reduce((s, c) => s + c.items.length, 0);

  return (
    <section
      id="skills"
      aria-label="Technical skills"
      className="border-b border-border-subtle py-20 sm:py-24"
    >
      <div className="frame">
        <SectionHeader
          label="Technical Skills"
          meta={`${skills.length} clusters · ${totalItems} entries`}
        />

        <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((cluster, i) => (
            <Reveal
              key={cluster.category}
              delay={i * 0.04}
              className="card flex flex-col gap-4 p-5 sm:p-6"
            >
              <h3 className="font-sans text-[13px] font-semibold uppercase tracking-[0.14em] text-fg">
                {cluster.category}
              </h3>
              <ul className="flex flex-wrap gap-1.5">
                {cluster.items.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
