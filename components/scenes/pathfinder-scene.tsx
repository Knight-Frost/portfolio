import { Scene, Stage, Planes, Plane, ClippedPlane, Beat } from "./stage";
import { DecisionPath } from "@/components/modules/decision-path";

const IMAGE = "/media/03-pathfinder-x.png";

/**
 * Pathfinder-X: a wipe in, then a crane -- rise and pull back off the
 * instrument to reveal how far the routes of light actually run.
 *
 * This is the one scene with an X rotation, which is what makes the pull-back
 * read as the camera lifting rather than simply retreating.
 *
 * Composition is varied again: beats top-left, panel docked below full-width.
 */
export function PathfinderScene() {
  return (
    <Scene
      id="pathfinder"
      scene="pathfinder"
      origin="67% 52%"
      height="600vh"
      cut="wipe"
      perspective={1500}
      accent="#4fc8f0"
      label="Pathfinder-X"
    >
      <Stage>
        <Planes cutmask>
          <Plane src={IMAGE} depth={0.4} bleed filter="blur(22px) brightness(0.8)" />
          <Plane
            src={IMAGE}
            depth={1}
            alt="A faceted instrument on a plateau with routes of light crossing a vast landscape"
          />
          <ClippedPlane src={IMAGE} depth={1.8} clipPath="inset(80% 0 0 0)" filter="blur(8px)" />
        </Planes>
        <div className="scrim scrim--pathfinder" aria-hidden="true" />

        <div className="stage__grid stage__grid--stacked">
          <div className="beatcol beatcol--wide">
            <Beat in={0.06} out={0.26} y={20}>
              <p className="beat__eyebrow">The challenge</p>
              <p className="beat__statement">
                Students pick majors with almost no view of what the work pays, where demand is going, or what the
                degree returns.
              </p>
            </Beat>

            <Beat in={0.24} out={0.44} y={20}>
              <h2 className="beat__title">Pathfinder-X</h2>
              <p className="beat__lede">Six decision domains, three federal sources, one queryable schema.</p>
              <p className="beat__meta">2025 to now · Laravel · MySQL · Java · REST</p>
            </Beat>

            <Beat in={0.62} out={1.05} y={20}>
              <p className="beat__eyebrow">The decision that mattered</p>
              <p className="beat__body">
                Every answer keeps its source. BLS, O*NET and College Scorecard use different codes, cadences and
                units, so nothing is merged into an anonymous average; each domain resolves to the dataset that can
                actually defend it.
              </p>
            </Beat>
          </div>

          <Beat in={0.34} out={1.05} y={26} className="panel panel--docked">
            <DecisionPath />
          </Beat>
        </div>
      </Stage>
    </Scene>
  );
}
