import { site } from "@/content/site";
import { Scene, Stage, Planes, Plane, ClippedPlane, Beat } from "./stage";

const IMAGE = "/media/00-title-chambers.png";

/**
 * The opening pull-back.
 *
 * The camera starts at 2.85x inside a single lit chamber and retreats until
 * the whole four-chamber object is in frame. The name is legible from the very
 * first frame -- the beat's `in` is negative so it is already fully faded up
 * before any scrolling happens, which was an explicit design requirement.
 */
export function HomeScene() {
  return (
    <Scene id="home" scene="home" origin="33% 30%" height="320vh" perspective={1400} label="Home">
      <Stage>
        <Planes>
          <Plane src={IMAGE} depth={0.42} bleed priority filter="blur(26px) brightness(0.72) saturate(1.05)" />
          <Plane
            src={IMAGE}
            depth={1}
            priority
            alt="A single dark structure containing four illuminated chambers"
          />
          <ClippedPlane src={IMAGE} depth={1.9} clipPath="inset(72% 0 0 0)" filter="blur(5px) brightness(0.85)" />
          <div className="bloom" aria-hidden="true" />
        </Planes>
        <div className="scrim scrim--home" aria-hidden="true" />

        <div className="home__col">
          <Beat in={-0.06} out={1.05} y={26} className="home__panel">
            <h1 className="home__name">Elton Sakyi</h1>
            <p className="home__statement">I&rsquo;m at my best where the blueprint ends.</p>
            <p className="home__body">
              When the requirements are incomplete, the logic is difficult, and the product still needs to feel
              effortless, I turn ambiguity into structure and structure into something people can use.
            </p>
            <p className="home__lead">Step inside the systems I&rsquo;ve built.</p>
            <div className="home__actions">
              <a className="action action--filled" href="#work">
                Selected work
              </a>
              <a className="action" href={site.resume} target="_blank" rel="noopener">
                Résumé
              </a>
              <a className="action" href="#contact">
                Contact
              </a>
            </div>
          </Beat>

          <Beat in={-0.06} out={1.05} y={26} className="home__facts">
            <span>B.S. Computer Science · Winthrop</span>
            <span>STEM OPT eligible · 3-year work authorization</span>
            <span>Open to full-time roles</span>
          </Beat>
        </div>

        <Beat in={-0.06} out={0.3} y={0} className="cue">
          <span>scroll</span>
          <span className="cue__rule" aria-hidden="true" />
        </Beat>
      </Stage>
    </Scene>
  );
}
