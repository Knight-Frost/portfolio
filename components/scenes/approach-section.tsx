import { ACCENT } from "@/lib/tokens";

/**
 * The habit behind the four systems, in four steps.
 *
 * Each numeral takes the accent of the project it most obviously came from, in
 * scroll order, so the section reads as a summary of what was just seen rather
 * than as generic process boilerplate.
 */
const STEPS = [
  {
    num: "01",
    accent: ACCENT.camp,
    title: "Find the constraint",
    body: "Medical privacy, disputed money, mismatched federal datasets. The hardest rule shapes the schema.",
  },
  {
    num: "02",
    accent: ACCENT.wyncrest,
    title: "Model it once",
    body: "Normalized tables, domain engines, service layers. Logic lives in one place so four portals can share it.",
  },
  {
    num: "03",
    accent: ACCENT.pathfinder,
    title: "Enforce on the server",
    body: "Policies and gates, not hidden buttons. If a role cannot do it, the request fails and the attempt is recorded.",
  },
  {
    num: "04",
    accent: ACCENT.futureyou,
    title: "Prove it, then ship it",
    body: "Automated tests, audit trails, a CI/CD pipeline built for EC2 behind Nginx. Deployment is part of the design, not an afterthought.",
  },
];

export function ApproachSection() {
  return (
    <section id="approach" className="section approach" aria-label="Approach">
      <div className="section__inner">
        <p className="eyebrow" data-reveal>
          How I work
        </p>
        <h2 className="heading approach__heading" data-reveal>
          Four systems, one habit: decide the rules before writing the screens.
        </h2>

        <div className="approach__grid">
          {STEPS.map((step) => (
            <div className="approach__cell" key={step.num} data-reveal>
              <p className="approach__num" style={{ color: step.accent }}>
                {step.num}
              </p>
              <p className="approach__step">{step.title}</p>
              <p className="approach__body">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
