"use client";

import { useCallback, useMemo, useState } from "react";
import { SCENARIO, SLIDERS } from "@/content/modules";
import { cameraStore, requestCameraUpdate } from "@/lib/camera-store";

function money(n: number): string {
  return `$${Math.round(n).toLocaleString("en-US")}`;
}

/**
 * The arithmetic layer, kept pure and separate.
 *
 * This mirrors how FutureYou itself was built and is the decision the project
 * beat calls out: the numbers are computed deterministically here, and the AI
 * layer only ever explains what this function already produced. A testable
 * function you can defend, wrapped in language that reads like a person wrote
 * it -- rather than a model asked to do arithmetic.
 */
function project(surplus: number, split: number, years: number) {
  const toDebt = surplus * (split / 100);
  const toInvest = surplus - toDebt;

  const r = SCENARIO.apr / 12; // monthly interest rate on the card
  const i = SCENARIO.ret / 12; // monthly investment return
  const n = years * 12;

  // If the payment does not clear the month's interest, the balance never
  // falls. Saying "never" is the honest answer; a very large month count
  // would imply the card eventually clears, which it does not.
  const minimum = SCENARIO.balance * r;
  const payoffMonths =
    toDebt <= minimum + 0.01 ? null : Math.ceil(-Math.log(1 - (r * SCENARIO.balance) / toDebt) / Math.log(1 + r));

  const futureValue = toInvest > 0 ? toInvest * ((Math.pow(1 + i, n) - 1) / i) : 0;
  const interestPaid = payoffMonths ? Math.max(0, toDebt * payoffMonths - SCENARIO.balance) : 0;

  // Sparkline: the same future-value curve sampled at even fractions of the
  // horizon, normalised to the final balance so the shape reads as growth
  // rather than as an absolute scale that changes under the reader.
  //
  // Rounded to two decimals deliberately. These heights are rendered into an
  // inline style during SSR, and a raw float serialises to different strings
  // on the server and in the browser -- which React reports as a hydration
  // mismatch. Two decimals is far below one device pixel of difference.
  const bars = Array.from({ length: SCENARIO.bars }, (_, k) => {
    const m = (n * (k + 1)) / SCENARIO.bars;
    const v = toInvest > 0 ? toInvest * ((Math.pow(1 + i, m) - 1) / i) : 0;
    const pct = futureValue > 0 ? Math.max(3, (v / futureValue) * 100) : 3;
    return Math.round(pct * 100) / 100;
  });

  return { toDebt, toInvest, payoffMonths, futureValue, interestPaid, bars };
}

/**
 * FutureYou: decision, consequence, action.
 *
 * The split slider also drives the scene -- more invested, brighter horizon.
 * It writes to the shared camera store rather than lifting state, so moving
 * the slider does not re-render anything outside this panel.
 */
export function DecisionSimulator() {
  const [surplus, setSurplus] = useState<number>(SLIDERS.surplus.default);
  const [split, setSplit] = useState<number>(SLIDERS.split.default);
  const [years, setYears] = useState<number>(SLIDERS.years.default);

  const result = useMemo(() => project(surplus, split, years), [surplus, split, years]);

  const onSplit = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const next = Number(event.target.value);
    // The camera loop reads this on its next frame and rebalances the horizon
    // bloom. No state is shared in the React sense, so there is no render
    // outside this panel -- but the loop only runs on scroll, so it has to be
    // asked to look again.
    cameraStore.split = next;
    requestCameraUpdate();
    setSplit(next);
  }, []);

  return (
    <>
      <div className="panel__head">
        <p className="panel__title">Move the dial. The horizon moves with it.</p>
        <p className="panel__note">sample scenario</p>
      </div>

      <div className="sliders">
        <label className="slider">
          <span className="slider__head">
            <span>Monthly surplus</span>
            <span className="slider__value">{money(surplus)} / mo</span>
          </span>
          <input
            type="range"
            min={SLIDERS.surplus.min}
            max={SLIDERS.surplus.max}
            step={SLIDERS.surplus.step}
            value={surplus}
            onChange={(e) => setSurplus(Number(e.target.value))}
          />
        </label>

        <label className="slider">
          <span className="slider__head">
            <span>Share to debt</span>
            <span className="slider__value">
              {split}% debt · {100 - split}% invest
            </span>
          </span>
          <input
            type="range"
            min={SLIDERS.split.min}
            max={SLIDERS.split.max}
            step={SLIDERS.split.step}
            value={split}
            onChange={onSplit}
          />
        </label>

        <label className="slider">
          <span className="slider__head">
            <span>Horizon</span>
            <span className="slider__value">{years} years</span>
          </span>
          <input
            type="range"
            min={SLIDERS.years.min}
            max={SLIDERS.years.max}
            step={SLIDERS.years.step}
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
          />
        </label>
      </div>

      <div className="outcomes">
        <div className="outcome">
          <p className="outcome__value">{result.payoffMonths === null ? "never" : `${result.payoffMonths} mo`}</p>
          <p className="outcome__label">until the $6,400 card at 18.9% is cleared</p>
        </div>
        <div className="outcome">
          <p className="outcome__value">{money(result.futureValue)}</p>
          <p className="outcome__label">invested balance at the horizon, 7% a year</p>
        </div>
        <div className="outcome">
          <p className="outcome__value">{result.payoffMonths === null ? "n/a" : money(result.interestPaid)}</p>
          <p className="outcome__label">interest paid on the card before it clears</p>
        </div>
      </div>

      <div className="spark" aria-hidden="true">
        {result.bars.map((h, k) => (
          <span className="spark__bar" key={k} style={{ height: `${h}%` }} />
        ))}
      </div>
      <p className="spark__caption">
        {result.toInvest > 0
          ? `${money(result.toInvest)} a month compounding for ${years} years`
          : "Everything is going to the card, so nothing is compounding yet."}
      </p>
    </>
  );
}
