"use client";

import { useCallback } from "react";
import { PROJECT_KEYS, PROJECT_NAMES } from "@/lib/tokens";
import { scrollToScene, skipActiveScene } from "@/lib/camera-store";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/**
 * The pill bar that appears only while one of the four project scenes holds
 * the viewport. Its visibility, position and active-chip colour are all
 * written by the camera loop -- this component owns only the click handlers.
 */
export function ProjectNav() {
  const reduced = useReducedMotion();

  const onGoto = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      const id = event.currentTarget.dataset.goto;
      if (id) scrollToScene(id, reduced);
    },
    [reduced],
  );

  const onSkip = useCallback(() => skipActiveScene(reduced), [reduced]);

  return (
    <div className="projnav" data-projnav aria-label="Projects">
      {PROJECT_KEYS.map((key) => (
        <button key={key} className="projnav__btn" type="button" data-goto={key} onClick={onGoto}>
          {PROJECT_NAMES[key]}
        </button>
      ))}
      <span className="projnav__divider" aria-hidden="true" />
      <button className="projnav__skip" type="button" onClick={onSkip}>
        Skip ahead ↓
      </button>
    </div>
  );
}
