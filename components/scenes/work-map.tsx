"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { ACCENT, PROJECT_NAMES, type ProjectKey } from "@/lib/tokens";
import { scrollToScene } from "@/lib/camera-store";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const IMAGE = "/media/00-title-chambers.png";

const IDLE_CAPTION = "Hover a chamber to light it. Select one to travel into that system.";

/** Where each project's chamber sits in the 16:9 frame, as percentages. */
const CHAMBERS: { key: ProjectKey; cx: number; cy: number }[] = [
  { key: "camp", cx: 33, cy: 30 },
  { key: "wyncrest", cx: 64, cy: 28 },
  { key: "pathfinder", cx: 33, cy: 64 },
  { key: "futureyou", cx: 62, cy: 64 },
];

/**
 * The project constellation: an escape hatch for anyone who does not want to
 * scroll through four pinned scenes to reach the one they care about.
 *
 * Lighting a chamber is done by stacking a brightened duplicate of the same
 * image above the base and revealing it through a radial mask centred on the
 * hovered pill. Brightening the whole image would read as a hover state on a
 * picture; masking it reads as that chamber's light coming on.
 */
export function WorkMap() {
  const reduced = useReducedMotion();
  const [lit, setLit] = useState<ProjectKey | null>(null);

  const onGoto = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      const id = event.currentTarget.dataset.goto;
      if (id) scrollToScene(id, reduced);
    },
    [reduced],
  );

  const spot = CHAMBERS.find((c) => c.key === lit);
  const mask = spot ? `radial-gradient(26% 32% at ${spot.cx}% ${spot.cy}%, #000 30%, transparent 72%)` : undefined;

  return (
    <section id="work" className="section work" aria-label="Work map">
      <div className="section__inner">
        <p className="eyebrow">Four systems</p>
        <h2 className="heading work__heading">Pick a world. The camera goes there.</h2>

        <div className="map">
          <Image
            className="map__base"
            src={IMAGE}
            alt="Four illuminated chambers, one per project"
            fill
            sizes="(max-width: 1240px) 100vw, 1240px"
            style={{ objectFit: "cover" }}
          />

          <div
            className="map__spot"
            aria-hidden="true"
            style={{ opacity: lit ? 1 : 0, maskImage: mask, WebkitMaskImage: mask }}
          >
            <Image src={IMAGE} alt="" fill sizes="(max-width: 1240px) 100vw, 1240px" style={{ objectFit: "cover" }} />
          </div>

          {CHAMBERS.map(({ key, cx, cy }) => (
            <button
              key={key}
              type="button"
              className="map__hot"
              style={{ left: `${cx}%`, top: `${cy}%`, border: `1px solid ${ACCENT[key]}8c` }}
              data-goto={key}
              onClick={onGoto}
              // Focus is wired to the same handlers as hover, so a keyboard
              // user gets the identical lighting cue and caption.
              onMouseEnter={() => setLit(key)}
              onMouseLeave={() => setLit(null)}
              onFocus={() => setLit(key)}
              onBlur={() => setLit(null)}
            >
              <span className="map__dot" style={{ background: ACCENT[key] }} aria-hidden="true" />
              {PROJECT_NAMES[key]}
            </button>
          ))}

          <p className="map__caption" aria-live="polite">
            {lit ? `${PROJECT_NAMES[lit]} · select to travel into this system.` : IDLE_CAPTION}
          </p>
        </div>
      </div>
    </section>
  );
}
