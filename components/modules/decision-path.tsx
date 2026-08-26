"use client";

import { useCallback, useState } from "react";
import { MAJORS, DOMAINS, SOURCE_COLOR, type MajorId } from "@/content/modules";

/**
 * Pathfinder-X: what one question costs in lookups.
 *
 * This panel deliberately shows no figures. The project's whole claim is that
 * BLS, O*NET and College Scorecard disagree on codes, cadences and units, and
 * that nothing is merged into an anonymous average -- so putting invented
 * numbers on screen here would refute the argument the panel exists to make.
 * What it shows instead is the shape of the query path and which dataset
 * answers each domain.
 */
export function DecisionPath() {
  const [majorId, setMajorId] = useState<MajorId>("cs");

  const major = MAJORS.find((m) => m.id === majorId) ?? MAJORS[0];
  const nodes = DOMAINS[majorId];

  const pickMajor = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    setMajorId(event.currentTarget.dataset.major as MajorId);
  }, []);

  return (
    <>
      <div className="panel__head panel__head--wrap">
        <p className="panel__title">One question, six lookups</p>
        <div className="panel__head-pills" role="group" aria-label="Major">
          {MAJORS.map((m) => {
            const on = m.id === majorId;
            return (
              <button
                key={m.id}
                type="button"
                className="pill"
                data-major={m.id}
                onClick={pickMajor}
                aria-pressed={on}
                style={{
                  borderColor: on ? "#4fc8f0" : undefined,
                  background: on ? "#4fc8f0" : undefined,
                  color: on ? "#08090b" : undefined,
                }}
              >
                {m.name}
              </button>
            );
          })}
        </div>
      </div>

      <p className="path__question">{major.q}</p>

      <div className="path__grid">
        {nodes.map(([domain, source, note]) => (
          <div className="path__card" key={domain}>
            <p className="path__source" style={{ color: SOURCE_COLOR[source] ?? "#4fc8f0" }}>
              {source}
            </p>
            <p className="path__domain">{domain}</p>
            <p className="path__note">{note}</p>
          </div>
        ))}
      </div>

      <p className="path__foot">
        Structure of the query path, not published figures. Live values come from the ingested datasets.
      </p>
    </>
  );
}
