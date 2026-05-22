import { summary } from "@/lib/data";
import { SectionHeader } from "./section-header";
import { Reveal } from "./reveal";

export function Summary() {
  return (
    <section
      id="summary"
      aria-label="Professional summary"
      className="border-b border-border-subtle py-20 sm:py-24"
    >
      <div className="frame">
        <SectionHeader label="Professional Summary" />

        <Reveal className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
          {/* Left: positioning headline */}
          <div className="flex flex-col gap-4">
            <p className="display max-w-[26ch] text-balance text-[1.5rem] font-medium leading-[1.2] text-fg sm:text-[1.7rem]">
              {summary.headline}
            </p>
          </div>

          {/* Right: 4 highlight cards in a clean 2×2 grid (no orphan) */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            {summary.cards.map((c, i) => (
              <Reveal
                key={c.title}
                delay={i * 0.04}
                className="card flex h-full flex-col gap-3 p-5"
              >
                <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-accent">
                  {c.key}
                </span>
                <h3 className="display text-[18px] font-medium leading-tight text-fg">
                  {c.title}
                </h3>
                <p className="text-[13.5px] leading-relaxed text-fg-muted">
                  {c.body}
                </p>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
