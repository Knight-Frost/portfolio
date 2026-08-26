import { site } from "@/content/site";
import { Scene, Stage, Planes, Plane, Beat } from "./stage";

const IMAGE = "/media/00-title-chambers.png";

/**
 * The conclusion. The opening image returns and the camera pulls far back, so
 * the four worlds the visitor has just travelled through resolve into a single
 * object again.
 *
 * Two planes only -- there is nothing left to reveal, so depth here would be
 * decoration rather than storytelling.
 */
export function ContactScene() {
  return (
    <Scene id="contact" scene="contact" origin="50% 48%" height="240vh" perspective={1400} label="Contact">
      <Stage className="stage--contact">
        <Planes>
          <Plane src={IMAGE} depth={0.5} bleed filter="blur(30px) brightness(0.55)" />
          <Plane src={IMAGE} depth={1} alt="The four chambers seen again from a distance" />
        </Planes>
        <div className="scrim scrim--contact" aria-hidden="true" />

        <Beat in={0.1} out={1.05} y={24} className="contact__beat">
          <div className="contact__inner">
            <p className="eyebrow">Four worlds, one body of work</p>
            <h2 className="heading contact__heading">
              If you are building something that has to be trusted, I would like to work on it.
            </h2>
            <a className="contact__email" href={site.mailto}>
              {site.email}
            </a>
            {/* No phone number, by choice. Email is the only direct channel,
                and it carries the filled treatment the phone button used to
                hold so the row still has one clear primary action. */}
            <div className="contact__actions">
              <a className="action action--filled" href={site.mailto}>
                Email me
              </a>
              <a className="action" href={site.resume} target="_blank" rel="noopener">
                Résumé PDF
              </a>
              <a className="action" href={site.linkedin} target="_blank" rel="noopener">
                LinkedIn
              </a>
            </div>
            <p className="contact__closing">
              Open to full-time roles · STEM OPT eligible with 3-year work authorization
            </p>
          </div>
        </Beat>
      </Stage>
    </Scene>
  );
}
