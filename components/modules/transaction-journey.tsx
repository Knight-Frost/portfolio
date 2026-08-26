"use client";

import { useCallback, useState } from "react";
import { LEDGER, LEDGER_KIND_COLOR } from "@/content/modules";

/**
 * Wyncrest: one rent payment walked through an append-only ledger.
 *
 * Each step appends a row and never rewrites an earlier one -- the duplicate
 * is refused at the boundary rather than cleaned up afterwards, and the waived
 * fee becomes a reversal entry pointing at the original rather than an edit to
 * it. The accumulating table is the argument: every balance can be walked back
 * to the event that caused it.
 */
export function TransactionJourney() {
  const [step, setStep] = useState(0);

  const atEnd = step >= LEDGER.length - 1;
  const current = LEDGER[step] ?? LEDGER[0];

  const pickStep = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    setStep(Number(event.currentTarget.dataset.step));
  }, []);

  const advance = useCallback(() => setStep((s) => Math.min(LEDGER.length - 1, s + 1)), []);
  const reset = useCallback(() => setStep(0), []);

  return (
    <>
      <div className="panel__head">
        <p className="panel__title">Follow one rent payment</p>
        <p className="panel__note">illustrative record</p>
      </div>

      <div className="ticks" role="group" aria-label="Journey step">
        {LEDGER.map((s, i) => (
          <button
            key={s.short}
            type="button"
            className="tick"
            data-step={i}
            onClick={pickStep}
            title={s.name}
            aria-current={i === step}
          >
            <span
              className="tick__bar"
              // Filled up to the current step, so the strip doubles as a
              // progress bar rather than needing a separate one.
              style={{ background: i <= step ? "#f2a93b" : "rgba(242,239,233,0.18)" }}
              aria-hidden="true"
            />
            <span className="tick__label" style={{ color: i === step ? "#f2a93b" : "rgba(242,239,233,0.64)" }}>
              {s.short}
            </span>
          </button>
        ))}
      </div>

      <div className="panel__section">
        <p className="step__title">{current.title}</p>
        <p className="step__body">{current.body}</p>

        <div className="ledger">
          <div className="ledger__row ledger__row--head" aria-hidden="true">
            <span>Entry</span>
            <span>Detail</span>
            <span className="ledger__amount">Amount</span>
            <span className="ledger__balance">Balance</span>
          </div>
          {LEDGER.slice(0, step + 1).map((s, i) => (
            <div className="ledger__row" key={i}>
              <span style={{ color: LEDGER_KIND_COLOR[s.row.kind] }}>{s.row.kind}</span>
              <span style={{ color: "rgba(242,239,233,0.82)" }}>{s.row.detail}</span>
              <span
                className="ledger__amount"
                // Credits read positive: money coming off a debt is good news
                // for the tenant, whatever its sign in the ledger.
                style={{ color: s.row.amount.startsWith("−") ? "#8fd6b4" : "rgba(242,239,233,0.88)" }}
              >
                {s.row.amount}
              </span>
              <span className="ledger__balance" style={{ color: "rgba(242,239,233,0.88)" }}>
                {s.row.balance}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="ledger__controls">
        <button type="button" className="btn btn--primary" onClick={advance} disabled={atEnd}>
          {atEnd ? "Journey complete" : "Advance →"}
        </button>
        <button type="button" className="btn" onClick={reset}>
          Reset
        </button>
        <span className="ledger__balance-note">balance {current.row.balance}</span>
      </div>
    </>
  );
}
