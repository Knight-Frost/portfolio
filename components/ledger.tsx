"use client";

import { useState } from "react";

/**
 * A small working model of the rule at the centre of Wyncrest's financial core:
 * lines are only ever appended, and the balance is never stored, only derived.
 *
 * It is a model, not the production code, and the slip says so. Amounts are
 * whole cents so the sums stay exact.
 */

type Line = {
  no: number;
  date: string;
  what: string;
  cents: number;
  /** Set on rent charges, so a second charge for the same month can be refused. */
  period?: string;
  /** Set on a reversal: the line it cancels out. */
  reverses?: number;
};

const START: Line[] = [
  { no: 1, date: "Mar 1", what: "Rent, March", cents: 125000, period: "2026-03" },
  { no: 2, date: "Mar 3", what: "Payment, card", cents: -125000 },
  { no: 3, date: "Apr 1", what: "Rent, April", cents: 125000, period: "2026-04" },
  { no: 4, date: "Apr 6", what: "Late fee", cents: 7500 },
];

const LATE_FEE_LINE = 4;

const money = (cents: number) =>
  (cents < 0 ? "−$" : "$") +
  (Math.abs(cents) / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function Ledger() {
  const [lines, setLines] = useState<Line[]>(START);
  const [said, setSaid] = useState("Choose an action below. Each one either adds an entry or is refused.");
  const [fresh, setFresh] = useState<number | null>(null);

  // The whole point: derived on every render, never kept in state.
  const balance = lines.reduce((sum, l) => sum + l.cents, 0);
  const reversed = new Set(lines.flatMap((l) => (l.reverses ? [l.reverses] : [])));

  function append(line: Omit<Line, "no">, message: string) {
    const no = lines.length + 1;
    setLines([...lines, { ...line, no }]);
    setFresh(no);
    setSaid(message);
  }

  function waiveFee() {
    if (reversed.has(LATE_FEE_LINE)) {
      setSaid("The late fee has already been reversed. A second reversal would credit money that was never owed, so nothing was added.");
      return;
    }
    append(
      { date: "Apr 9", what: `Late fee waived, reverses line ${LATE_FEE_LINE}`, cents: -7500, reverses: LATE_FEE_LINE },
      `A reversal has been recorded. The original fee remains on line ${LATE_FEE_LINE}, so the history shows both the charge and its waiver.`,
    );
  }

  function chargeAgain() {
    const existing = lines.find((l) => l.period === "2026-04");
    setFresh(null);
    setSaid(
      `April rent has already been recorded on line ${existing?.no ?? 3}. The duplicate charge was prevented, and the balance remains unchanged.`,
    );
  }

  function pay() {
    append({ date: "Apr 12", what: "Payment, bank transfer", cents: -60000 }, "The payment has been recorded as a new transaction, and the outstanding balance has been recalculated from every entry.");
  }

  function reset() {
    setLines(START);
    setFresh(null);
    setSaid("The ledger has been reset to its original four entries.");
  }

  return (
    <figure className="ledger" aria-labelledby="ledger-title">
      <figcaption>
        <p id="ledger-title" className="ledger__title">
          The Ledger of Unit 4B
        </p>
        <p className="ledger__small">An illustrative model of Wyncrest’s accounting principle, not production code.</p>
      </figcaption>

      <table className="ledger__table">
        <thead>
          <tr>
            <th scope="col">
              <span className="visually-hidden">Line</span>
            </th>
            <th scope="col">Date</th>
            <th scope="col">Transaction</th>
            <th scope="col" className="num">
              Amount
            </th>
          </tr>
        </thead>
        <tbody>
          {lines.map((l) => (
            <tr key={l.no} className={l.no === fresh ? "is-fresh" : undefined}>
              <td className="ledger__no">{l.no}</td>
              <td>{l.date}</td>
              <td>
                {l.what}
                {reversed.has(l.no) && <span className="ledger__flag"> (reversed below)</span>}
              </td>
              <td className="num">{money(l.cents)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row" colSpan={3}>
              Outstanding Balance
            </th>
            <td className="num ledger__balance">{money(balance)}</td>
          </tr>
        </tfoot>
      </table>

      <p className="ledger__said" role="status" aria-live="polite">
        {said}
      </p>

      <div className="ledger__actions">
        <button type="button" onClick={waiveFee}>
          Waive the late fee
        </button>
        <button type="button" onClick={chargeAgain}>
          Repeat April charge
        </button>
        <button type="button" onClick={pay}>
          Record a $600 payment
        </button>
        <button type="button" className="ledger__reset" onClick={reset}>
          Reset ledger
        </button>
      </div>
    </figure>
  );
}
