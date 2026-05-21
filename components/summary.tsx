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
        <SectionHeader label="Professional Summary" meta="Positioning" />

        <Reveal className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.4fr]">
          {/* Left: positioning headline */}
          <p className="display max-w-[24ch] text-balance text-[1.5rem] font-medium leading-[1.2] text-fg sm:text-[1.7rem]">
            {summary.headline}
          </p>

          {/* Right: bullets in two columns on lg */}
          <ul className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-2">
            {summary.bullets.map((b, i) => (
              <li
                key={i}
                className="card flex items-start gap-3 p-4 sm:p-5"
              >
                <span className="mt-1 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                <span className="text-[14px] leading-relaxed text-fg">
                  {b}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
