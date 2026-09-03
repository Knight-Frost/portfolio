"use client";

import Image from "next/image";
import { useCallback } from "react";
import { ACCENT, PROJECT_NAMES, type ProjectKey } from "@/lib/tokens";
import { scrollToScene } from "@/lib/camera-store";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type Chamber = {
  key: ProjectKey;
  /** That project's own scene art, the world the camera travels into. */
  img: string;
  /**
   * Framing for the crop, reusing the scene's own `transform-origin` so the
   * card converges on the same object the camera does.
   */
  origin: string;
  line: string;
  meta: string;
};

const CHAMBERS: Chamber[] = [
  {
    key: "camp",
    img: "/media/01-camp-burnt-gin.png",
    origin: "58% 48%",
    line: "One camper record, four role-scoped portals, from intake through audit.",
    meta: "2025-2026 · Laravel 12 · React/TypeScript · MySQL",
  },
  {
    key: "wyncrest",
    img: "/media/02-wyncrest.png",
    origin: "34% 46%",
    line: "The whole tenancy lifecycle on one append-only ledger.",
    meta: "2025-2026 · Laravel 12 · React/TypeScript · CI/CD",
  },
  {
    key: "pathfinder",
    img: "/media/03-pathfinder-x.png",
    origin: "67% 52%",
    line: "Six decision domains, three federal sources, one queryable schema.",
    meta: "2025 to now · Laravel · MySQL · Java · REST",
  },
  {
    key: "futureyou",
    img: "/media/04-futureyou.png",
    origin: "30% 58%",
    line: "A decision, its consequence, and the action that follows, in one loop.",
    meta: "March 2026 · Next.js/TypeScript · PostgreSQL/Prisma",
  },
];

/**
 * The project index: four cards, one per system.
 *
 * Each card carries that project's own scene art rather than a crop of the
 * shared four-chamber image. Cropping the shared image was tried first and
 * loses twice: neighbouring chambers bleed into the frame at any zoom loose
 * enough to stay sharp, and a zoom tight enough to isolate one chamber has to
 * upscale past the source resolution. Scene art is sharp, cannot bleed, and
 * previews the world the visitor is about to travel into, which is what the
 * heading promises. The four-chambers-as-one-object motif still opens and
 * closes the page.
 */
export function WorkMap() {
  const reduced = useReducedMotion();

  const onGoto = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      const id = event.currentTarget.dataset.goto;
      if (id) scrollToScene(id, reduced);
    },
    [reduced],
  );

  return (
    <section id="work" className="section work" aria-label="Work">
      <div className="section__inner">
        <p className="eyebrow">Four systems</p>
        <h2 className="heading work__heading">Pick a world. The camera goes there.</h2>

        <div className="chambers">
          {CHAMBERS.map(({ key, img, origin, line, meta }) => (
            <button
              key={key}
              type="button"
              className="chamber"
              data-goto={key}
              onClick={onGoto}
              style={{ "--accent": ACCENT[key] } as React.CSSProperties}
            >
              <span className="chamber__media" aria-hidden="true">
                {/* Eager, not lazy. This is the second section on the page, so
                    a visitor reaches it within a second or two of the hero, and
                    lazy card art pops in visibly after they arrive. Not
                    `priority` either: these should not compete with the hero's
                    preload, just start as soon as the browser reaches them. */}
                <Image
                  className="chamber__img"
                  src={img}
                  alt=""
                  fill
                  loading="eager"
                  sizes="(max-width: 760px) 100vw, 50vw"
                  style={{ objectFit: "cover", objectPosition: origin }}
                />
              </span>
              <span className="chamber__scrim" aria-hidden="true" />

              <span className="chamber__body">
                <span className="chamber__name">
                  <span className="chamber__dot" aria-hidden="true" />
                  {PROJECT_NAMES[key]}
                </span>
                <span className="chamber__line">{line}</span>
                <span className="chamber__meta">{meta}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
