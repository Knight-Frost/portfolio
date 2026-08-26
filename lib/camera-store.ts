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
 * Scroll to a scene, landing slightly *inside* it so the camera has already
 * begun moving when the visitor arrives -- landing at exactly `offsetTop`
 * would present a motionless first frame.
 */
export function scrollToScene(id: string, reduced: boolean) {
  const target = document.getElementById(id);
  if (!target) return;
  window.scrollTo({
    top: target.offsetTop + window.innerHeight * 0.15,
    behavior: reduced ? "auto" : "smooth",
  });
}

/** Scroll to the end of the current pin, skipping the rest of its beats. */
export function skipActiveScene(reduced: boolean) {
  const scene = cameraStore.activeScene;
  if (!scene) return;
  window.scrollTo({
    top: scene.offsetTop + scene.offsetHeight - window.innerHeight * 0.9,
    behavior: reduced ? "auto" : "smooth",
  });
}
