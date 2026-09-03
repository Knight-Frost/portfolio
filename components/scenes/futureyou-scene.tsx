import { Scene, Stage, Planes, Plane, ClippedPlane, Beat } from "./stage";
import { DecisionSimulator } from "@/components/modules/decision-simulator";

const IMAGE = "/media/04-futureyou.png";

/**
 * FutureYou: a wipe in, then a forward track past the dial toward the horizon.
 *
 * The foreground plane here is clipped to a vertical band on the right rather
 * than the usual bottom band, so the object the camera passes is beside it
 * rather than beneath it -- which is what makes this move read as travelling
 * forward rather than descending.
 *
 * The horizon bloom is the one element on the page a control can change: the
 * simulator's invest/debt split drives its brightness through the camera loop.
 *
 * Composition: beats left, wider panel right.
 */
export function FutureYouScene() {
  return (
    <Scene
      id="futureyou"
      scene="futureyou"
      origin="22% 60%"
      height="600vh"
      cut="wipe"
      accent="#f5c452"
      label="FutureYou"
    >
      <Stage>
        <Planes cutmask>
          <Plane src={IMAGE} depth={0.42} bleed filter="blur(24px) brightness(0.78)" />
          <Plane src={IMAGE} depth={1} alt="A control dial casting diverging paths of light toward a bright horizon" />
          <ClippedPlane src={IMAGE} depth={1.9} clipPath="inset(0 0 0 78%)" filter="blur(6px)" />
          <div className="horizon" data-horizon aria-hidden="true" />
        </Planes>
        <div className="scrim scrim--futureyou" aria-hidden="true" />

        <div className="stage__grid" style={{ gridTemplateColumns: "minmax(0, 0.85fr) minmax(0, 1.15fr)" }}>
          <div className="beatcol">
            <Beat in={0.05} out={0.24} y={20}>
              <p className="beat__eyebrow">The challenge</p>
              <p className="beat__statement">
                Financial advice arrives as advice. People need to see the consequence of the choice before they
                make it.
              </p>
            </Beat>

            <Beat in={0.22} out={0.44} y={20}>
              <h2 className="beat__title">FutureYou</h2>
              <p className="beat__lede">
                A decision → consequence → action loop, built and presented in a hackathon weekend.
              </p>
              <p className="beat__meta">March 2026 · Next.js/TypeScript · PostgreSQL/Prisma</p>
            </Beat>

            <Beat in={0.42} out={0.7} y={20}>
              <p className="beat__eyebrow">The decision that mattered</p>
              <p className="beat__body">
                The arithmetic layer is deterministic and testable. The AI layer only explains what that layer
                already computed, so the numbers can be defended and the guidance still reads like a person wrote
                it.
              </p>
            </Beat>

            <Beat in={0.68} out={1.05} y={20}>
              <div className="metric-row">
                <span>4th</span>
                <span>of 18 teams at LetsBuild 26.3, built and presented end to end.</span>
              </div>
            </Beat>
          </div>

          <Beat in={0.3} out={1.05} y={28} className="panel">
            <DecisionSimulator />
          </Beat>
        </div>
      </Stage>
    </Scene>
  );
}
