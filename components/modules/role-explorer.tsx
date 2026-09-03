"use client";

import { useCallback, useState } from "react";
import { ROLES, AUDIT_EMPTY, AUDIT_MAX, accessChip, type RoleId } from "@/content/modules";

/**
 * Camp Burnt Gin: one camper record, four role-scoped projections of it.
 *
 * The demonstration is that switching role changes what the *record* is, not
 * which buttons are visible, and that no single role holds everything. A plain
 * Admin cannot authorize a clinical override or read the audit trail. Medical
 * staff can open the file but never the roster. The blocked rows are the payload.
 */
export function RoleExplorer() {
  const [roleId, setRoleId] = useState<RoleId>("applicant");
  const [log, setLog] = useState<string[]>([]);

  const role = ROLES.find((r) => r.id === roleId) ?? ROLES[0];

  const pickRole = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    const id = event.currentTarget.dataset.role as RoleId | undefined;
    const next = ROLES.find((r) => r.id === id);
    if (!next) return;

    const now = new Date();
    const stamp = [now.getHours(), now.getMinutes(), now.getSeconds()]
      .map((n) => String(n).padStart(2, "0"))
      .join(":");
    const line = `${stamp} · ${next.name} opened camper #4118 · ${next.action}`;

    setRoleId(next.id);
    // Appended, never edited -- and capped, because the panel is a fixed
    // height inside a pinned scene and cannot grow.
    setLog((prev) => [line, ...prev].slice(0, AUDIT_MAX));
  }, []);

  const lines = log.length ? log : [AUDIT_EMPTY];

  return (
    <>
      <div className="panel__head">
        <p className="panel__title">Role explorer · one camper record</p>
        <p className="panel__note">simplified from the policy layer</p>
      </div>

      <div className="panel__pills" role="group" aria-label="Role">
        {ROLES.map((r) => {
          const on = r.id === roleId;
          return (
            <button
              key={r.id}
              type="button"
              className="pill"
              data-role={r.id}
              onClick={pickRole}
              aria-pressed={on}
              style={{
                borderColor: on ? r.accent : undefined,
                background: on ? r.accent : undefined,
                color: on ? "#08090b" : undefined,
              }}
            >
              {r.name}
            </button>
          );
        })}
      </div>

      <p className="panel__summary">{role.summary}</p>

      <div className="panel__section">
        <div className="record__head">
          <p className="record__id">Camper #4118 · Session 3</p>
          <p className="record__status" style={{ color: role.accent }}>
            {role.status}
          </p>
        </div>
        {role.rows.map(([label, access]) => {
          const chip = accessChip(access);
          return (
            <div className="record__row" key={label}>
              <span
                className="record__label"
                // Blocked fields dim their label too, so a scan down the
                // column reads as "this role cannot see this" without
                // relying on the chip's colour alone.
                style={{ color: access === "blocked" ? "rgba(242,239,233,0.66)" : "rgba(242,239,233,0.92)" }}
              >
                {label}
              </span>
              <span className="chip" style={{ background: chip.bg, color: chip.fg }}>
                {access}
              </span>
            </div>
          );
        })}
      </div>

      <div className="panel__foot">
        <p className="audit__head">Audit trail: appended, never edited</p>
        <div aria-live="polite">
          {lines.map((line, i) => (
            <p className="audit__line" key={`${line}-${i}`}>
              {line}
            </p>
          ))}
        </div>
      </div>
    </>
  );
}
