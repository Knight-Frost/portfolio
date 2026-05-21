import { focus } from "@/lib/data";
import { SectionHeader } from "./section-header";
import { Reveal } from "./reveal";

export function Focus() {
  return (
    <section
      id="focus"
      aria-label="Engineering focus"
      className="border-b border-border-subtle py-20 sm:py-24"
    >
      <div className="frame">
        <SectionHeader
          label="Engineering Focus"
          meta={`${focus.length} areas`}
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {focus.map((area, i) => (
            <Reveal
              key={area.title}
              delay={i * 0.03}
              className="card flex h-full flex-col gap-3 p-5"
            >
              <h3 className="display text-[17px] font-medium leading-tight text-fg">
                {area.title}
              </h3>
              <p className="text-[13px] leading-relaxed text-fg-muted">
                {area.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
