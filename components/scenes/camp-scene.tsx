import { Scene, Stage, Planes, Plane, ClippedPlane, Beat } from "./stage";
import { RoleExplorer } from "@/components/modules/role-explorer";

const IMAGE = "/media/01-camp-burnt-gin.png";

/**
 * Camp Burnt Gin: dolly in fast, then orbit the dais.
 *
 * The two extra planes are wedges of the same image at depth 2.3, clipped to
 * the left and right edges of the frame. They sweep outward over the first 22%
 * of the scene, so entering the scene feels like passing between two nearer
 * objects rather than zooming a photograph.
 *
 * Composition: beats left, interactive panel right.
 */
export function CampScene() {
  return (
    <Scene id="camp" scene="camp" origin="58% 48%" height="620vh" accent="#6fcb9f" label="Camp Burnt Gin">
      <Stage>
        <Planes>
          <Plane src={IMAGE} depth={0.42} bleed filter="blur(24px) brightness(0.8)" />
          <Plane
            src={IMAGE}
            depth={1}
            alt="Illuminated records on a circular dais surrounded by six glass panels"
          />
          <ClippedPlane
            src={IMAGE}
            depth={2.3}
            pass="left"
            clipPath="polygon(0 0, 34% 0, 26% 100%, 0 100%)"
            filter="blur(6px) brightness(1.02)"
          />
          <ClippedPlane
            src={IMAGE}
            depth={2.3}
            pass="right"
            clipPath="polygon(72% 0, 100% 0, 100% 100%, 80% 100%)"
            filter="blur(6px) brightness(1.02)"
          />
        </Planes>
        <div className="scrim" aria-hidden="true" />

        <div className="stage__grid" style={{ gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.05fr)" }}>
          <div className="beatcol">
            <Beat in={0.05} out={0.24} y={22}>
              <p className="beat__eyebrow">The challenge</p>
              <p className="beat__statement">
                A camp responsible for children&rsquo;s health was managing 250+ applications on paper. Parents,
                administrators, and medical staff all needed the same camper record, but each needed a different
                view of it.
              </p>
            </Beat>

            <Beat in={0.22} out={0.42} y={22}>
              <h2 className="beat__title">Camp Burnt Gin</h2>
              <p className="beat__lede">
                One application platform with four role-scoped portals, from intake through audit.
              </p>
              <p className="beat__meta">2025-2026 · Laravel 12 · React/TypeScript · MySQL · AWS EC2</p>
            </Beat>

            <Beat in={0.4} out={0.62} y={22}>
              <p className="beat__eyebrow">How it works</p>
              <p className="beat__body">
                One camper record sits at the centre. Each role gets a different projection of it, decided
                server-side by Laravel policies, not by hiding buttons in the UI.
              </p>
              <p className="beat__aside">Switch roles on the right and watch the same record change shape.</p>
            </Beat>

            <Beat in={0.6} out={0.8} y={22}>
              <p className="beat__eyebrow">The decision that mattered</p>
              <p className="beat__body">
                Authority is shaped per role, not stacked. Only a super admin can read the audit trail. A clinical
                override needs the medical role, which a plain administrator does not hold. Medical staff can open a
                camper&rsquo;s file only while that camper is active. Every access is written to the audit trail.
              </p>
            </Beat>

            <Beat in={0.78} out={1.05} y={22}>
              <p className="beat__eyebrow">Shipped</p>
              <div className="metrics">
                <div>
                  <div className="metric__value">250+</div>
                  <div className="metric__label">applicants handled each year</div>
                </div>
                <div>
                  <div className="metric__value">4</div>
                  <div className="metric__label">role-scoped portals, intake to audit</div>
                </div>
                <div>
                  <div className="metric__value">12+</div>
                  <div className="metric__label">workflow modules, intake to audit</div>
                </div>
              </div>
            </Beat>
          </div>

          <Beat in={0.38} out={1.05} y={30} className="panel">
            <RoleExplorer />
          </Beat>
        </div>
      </Stage>
    </Scene>
  );
}
