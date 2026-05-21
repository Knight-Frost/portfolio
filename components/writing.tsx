import { writing } from "@/lib/data";
import { SectionHeader } from "./section-header";
import { Reveal } from "./reveal";

export function Writing() {
  return (
    <section
      id="writing"
      aria-label="Writing & Research"
      className="border-b border-border-subtle py-20 sm:py-24"
    >
      <div className="frame">
        <SectionHeader
          label="Writing & Research"
          meta={`${writing.length} papers`}
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {writing.map((piece, i) => (
            <Reveal key={piece.title} delay={i * 0.05}>
              <article className="card flex h-full flex-col gap-4 p-6 sm:p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <span className="mono-meta">{piece.date}</span>
                  <span className="mono-meta text-fg-muted">{piece.where}</span>
                </div>
                <h3 className="display text-[1.2rem] font-medium leading-snug text-fg sm:text-[1.3rem]">
                  {piece.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-fg-muted">
                  {piece.note}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
