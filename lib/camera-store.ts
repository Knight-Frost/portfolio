import { PROJECT_KEYS, type ProjectKey } from "@/lib/tokens";

/**
 * A tiny mutable singleton shared between the camera loop and the components
 * that need to read or write camera-adjacent values without re-rendering.
 *
 * Two things live here, both for the same reason -- React state would be the
 * wrong tool:
 *
 *   `activeScene` is written by the rAF loop up to 60 times a second. The only
 *   consumer is the "Skip ahead" button's click handler, which reads it once,
 *   on click. Routing that through state would re-render the tree every frame
 *   to serve a value nobody looks at until a click happens.
 *
 *   `split` goes the other way: the FutureYou simulator writes it on every
 *   slider input, and the camera loop reads it each frame to brighten the
 *   horizon bloom. Lifting it into shared state would couple a 60fps loop to
 *   a React render pass in the opposite direction.
 */
export const cameraStore = {
  /** The scene section currently holding the viewport, or null between scenes. */
  activeScene: null as HTMLElement | null,
  /** FutureYou: percent of monthly surplus sent to debt rather than invested. */
  split: 60,
};

/**
 * Lets a component ask the camera to recompute without scrolling.
 *
 * The loop normally only runs on scroll, which is fine for everything it reads
 * from the document. It is not fine for `split`: the FutureYou panel promises
 * that moving the dial moves the horizon, and without this the light would not
 * change until the visitor happened to scroll.
 */
let requestUpdate: (() => void) | null = null;

export function setCameraUpdater(fn: (() => void) | null) {
  requestUpdate = fn;
}

export function requestCameraUpdate() {
  requestUpdate?.();
}

/**
 * Scroll to a scene, landing at the point where its first text beat is fully
 * legible.
 *
 * The offset is expressed in *scene progress*, not pixels, and that is the
 * whole point. A pinned scene's progress runs across `offsetHeight - vh`,
 * which is 520vh for the 620vh project scenes. Offsetting by a fraction of the
 * viewport instead -- say `vh * 0.15` -- lands at progress 0.0003, which is
 * indistinguishable from the very first frame: bare artwork, no words, and the
 * visitor has to scroll before anything appears.
 *
 * Every scene's opening beat starts fading in by progress 0.06 and is fully
 * opaque one fade window (0.05) later, so 0.12 clears all four with room to
 * spare while still leaving most of the shot ahead of the visitor.
 */
const LANDING_PROGRESS = 0.12;

export function scrollToScene(id: string, reduced: boolean) {
  const target = document.getElementById(id);
  if (!target) return;
  const span = Math.max(1, target.offsetHeight - window.innerHeight);
  window.scrollTo({
    top: target.offsetTop + span * LANDING_PROGRESS,
    behavior: reduced ? "auto" : "smooth",
  });
}

/**
 * Skip the rest of the current scene and arrive at the next one.
 *
 * The obvious implementation -- scroll to the end of the current pin -- reads
 * as broken. It lands in the gap where the current stage has stopped sticking
 * and the next section has not begun, so the visitor is dropped into a
 * transitional dead zone at the tail of the scene they were already trying to
 * leave. "Skip ahead" should mean "take me to the next thing", so it targets
 * the next scene's opening beat, the same place the navigator chips land on.
 */
export function skipActiveScene(reduced: boolean) {
  const scene = cameraStore.activeScene;
  if (!scene) return;

  // Only project scenes count as somewhere to skip *to*. `[data-scene]` also
  // matches home and contact, and contact sits after the approach and about
  // sections, so taking the next match blindly would leap over both of them.
  const scenes = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));
  const after = scenes.slice(scenes.indexOf(scene) + 1);
  const next = after.find((el) => PROJECT_KEYS.includes(el.dataset.scene as ProjectKey));

  if (next) {
    const span = Math.max(1, next.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: next.offsetTop + span * LANDING_PROGRESS,
      behavior: reduced ? "auto" : "smooth",
    });
    return;
  }

  // Past the last project there is nothing left to skip into, so fall through
  // to the section that follows the sequence.
  const approach = document.getElementById("approach");
  if (approach) window.scrollTo({ top: approach.offsetTop, behavior: reduced ? "auto" : "smooth" });
}
