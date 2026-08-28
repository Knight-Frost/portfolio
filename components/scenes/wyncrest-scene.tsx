import { Scene, Stage, Planes, Plane, ClippedPlane, Beat } from "./stage";
import { TransactionJourney } from "@/components/modules/transaction-journey";

const IMAGE = "/media/02-wyncrest.png";

/**
 * Wyncrest: a circle match cut in, then a lateral track.
 *
 * The circular wipe is chosen to match the stacked rings in the artwork and
 * the dais that closed the previous scene, so the cut reads as one continuous
 * camera move between two places rather than a slide transition.
 *
 * Composition is mirrored from Camp: panel left, beats right.
 */
export function WyncrestScene() {
  return (
    <Scene
      id="wyncrest"
      scene="wyncrest"
      origin="26% 46%"
      height="620vh"
      cut="circle"
      accent="#f2a93b"
      label="Wyncrest"
    >
      <Stage>
        <Planes cutmask>
          <Plane src={IMAGE} depth={0.42} bleed filter="blur(24px) brightness(0.78)" />
          <Plane
            src={IMAGE}
            depth={1}
            alt="A lit residence beside a stack of glowing rings threaded by a line of light"
          />
          <ClippedPlane src={IMAGE} depth={1.95} clipPath="inset(78% 0 0 0)" filter="blur(7px) brightness(0.9)" />
        </Planes>
        <div className="scrim" aria-hidden="true" />

        <div className="stage__grid" style={{ gridTemplateColumns: "minmax(0, 1.05fr) minmax(0, 1fr)" }}>
          <Beat in={0.34} out={1.05} y={30} className="panel">
            <TransactionJourney />
          </Beat>

          <div className="beatcol">
            <Beat in={0.05} out={0.22} y={22}>
              <p className="beat__eyebrow">The challenge</p>
              <p className="beat__statement">
                Rent in Ghana often moves offline: cash, transfers, part payments. When money and records disagree,
                someone loses a dispute.
              </p>
            </Beat>

            <Beat in={0.2} out={0.4} y={22}>
              <h2 className="beat__title">Wyncrest</h2>
              <p className="beat__lede">
                The whole tenancy lifecycle on one append-only ledger. Co-founder, sole developer.
              </p>
              <p className="beat__meta">2025-2026 · Laravel 12 · React/TypeScript · MySQL · CI/CD</p>
            </Beat>

            <Beat in={0.55} out={0.78} y={22}>
              <p className="beat__eyebrow">The decision that mattered</p>
              <p className="beat__body">
                Nothing in the ledger is ever updated in place. A correction is a new entry that points at the old
                one, so a balance can always be walked back to the event that caused it. Duplicate captures are
                rejected at the boundary rather than cleaned up later.
              </p>
            </Beat>

            <Beat in={0.76} out={1.05} y={22}>
              <p className="beat__eyebrow">What holds it together</p>
              <div className="metrics">
                <div>
                  <div className="metric__value">1,080</div>
                  <div className="metric__label">automated tests passing across the domain engines</div>
                </div>
                <div>
                  <div className="metric__value">9</div>
                  <div className="metric__label">domain engines holding the business logic</div>
                </div>
                <div>
                  <div className="metric__value">10</div>
                  <div className="metric__label">admin capabilities, enforced server-side by gates</div>
                </div>
              </div>
            </Beat>
          </div>
        </div>
      </Stage>
    </Scene>
  );
}
