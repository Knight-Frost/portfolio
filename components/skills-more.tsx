"use client";

import { useId, useState } from "react";
import { allSkills } from "@/content/site";
import { ArrowRight } from "./icons";

/**
 * "View technical skills" opens the full list from the CV under the tile grid.
 *
 * Returns a fragment on purpose: the button and the panel become separate
 * items of the skills section's grid, so CSS can put the button under the
 * intro text and stretch the panel across the full width below the tiles.
 * The panel is in the HTML from the start and only hidden, so search engines
 * still see the full list.
 */
export function SkillsMore() {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <>
      <button
        type="button"
        className="btn btn--outline skills__toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? "Hide technical skills" : "View technical skills"}
        <ArrowRight className={`btn__icon${open ? " is-turned" : ""}`} />
      </button>

      <div id={panelId} className="skills__all" hidden={!open}>
        <dl>
          {allSkills.map((s) => (
            <div key={s.area}>
              <dt>{s.area}</dt>
              <dd>{s.items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}
