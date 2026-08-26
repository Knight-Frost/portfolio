/**
 * The camera scrubber's pure maths.
 *
 * A "shot" maps a scene's scroll progress `p` (0 at the moment the scene pins,
 * 1 at the moment it unpins) onto a virtual camera: scale, translate X/Y as a
 * percentage of the element's own size, and rotation about Y/X in degrees.
 *
 * These curves are the design's final authored values -- they are what makes
 * each scene feel like a specific camera move (a dolly, an orbit, a crane)
 * rather than generic parallax. Change them only with the design in hand.
 */

export function clamp(v: number, lo = 0, hi = 1): number {
  return Math.max(lo, Math.min(hi, v));
}

/** Cubic out: fast departure, long settle. Used wherever the camera arrives. */
export function ease(t: number): number {
  return 1 - Math.pow(1 - clamp(t), 3);
}

/** Smoothstep: eased at both ends. Used for lateral drift and rotation. */
export function smooth(t: number): number {
  const x = clamp(t);
  return x * x * (3 - 2 * x);
}

export type Shot = {
  /** Scale of the subject plane. */
  s: number;
  /** Translate X, in percent of element width. */
  x: number;
  /** Translate Y, in percent of element height. */
  y: number;
  /** Rotate about Y, in degrees. */
  ry: number;
  /** Rotate about X, in degrees. */
  rx: number;
};

export type SceneKey = "home" | "camp" | "wyncrest" | "pathfinder" | "futureyou" | "contact";

export const SHOTS: Record<SceneKey, (p: number) => Shot> = {
  // Opening pull-back: starts buried inside one lit chamber at 2.85x and
  // retreats until the whole four-chamber object is in frame.
  home: (p) => ({
    s: 2.85 - 1.95 * ease(clamp(p / 0.62)) - 0.06 * clamp((p - 0.62) / 0.38),
    x: 0,
    y: 0,
    ry: 0,
    rx: 0,
  }),

  // Dolly in fast (first 18%), then orbit the dais for the rest.
  camp: (p) => {
    const dolly = ease(clamp(p / 0.18));
    const orb = clamp((p - 0.18) / 0.72);
    return {
      s: 1.06 + 0.42 * dolly - 0.2 * ease(orb),
      x: -3 + 6 * orb,
      y: 0,
      ry: -9 + 18 * smooth(orb),
      rx: 0,
    };
  },

  // Push in on the residence, then track sideways to the ledger.
  wyncrest: (p) => ({
    s: 1.32 + 0.24 * ease(clamp(p / 0.55)) - 0.14 * clamp((p - 0.55) / 0.45),
    x: 9 - 17 * smooth(p),
    y: 1 - 3 * p,
    ry: 6 - 11 * smooth(p),
    rx: 0,
  }),

  // Crane: rise and pull back off the instrument to reveal the landscape.
  pathfinder: (p) => ({
    s: 1.95 - 0.95 * ease(p),
    x: -4 + 6 * p,
    y: 7 - 13 * ease(p),
    rx: 7 - 7 * ease(p),
    ry: 0,
  }),

  // Forward track past the dial toward the horizon.
  futureyou: (p) => ({
    s: 1.62 - 0.44 * ease(p),
    x: 2 - 15 * smooth(p),
    y: 1 - 2 * p,
    ry: 4 - 7 * smooth(p),
    rx: 0,
  }),

  // Final pull far back, so the four worlds read as one object again.
  contact: (p) => ({ s: 1.22 - 0.4 * ease(p), x: 0, y: 0, ry: 0, rx: 0 }),
};

/**
 * Per-plane transform for one depth layer.
 *
 * `d` is the plane's depth factor (0.4 atmosphere, 1 subject, ~1.9 foreground).
 * `depth` and `motion` are the global 0..1.6 intensity dials; both drop to 0
 * under prefers-reduced-motion, which collapses every plane onto the same
 * static transform.
 *
 * The perspective is applied per plane as a transform function rather than as
 * a `perspective` property on their shared parent. That keeps the planes in a
 * flat stacking context, so they paint in DOM order instead of being sorted by
 * 3D geometry -- see the note on `.planes` in globals.css for why that matters.
 */
export function planeTransform(
  shot: Shot,
  d: number,
  depth: number,
  motion: number,
  reduced: boolean,
  perspective: number,
) {
  const dz = 1 + (d - 1) * depth;
  const s = reduced ? 1.02 : 1 + (shot.s - 1) * dz;
  const tx = shot.x * dz * motion;
  const ty = shot.y * dz * motion;
  // Rotation is damped differently from translation so foreground planes swing
  // more than the subject without shearing off-frame.
  const ry = shot.ry * (0.5 + d * 0.45) * motion;
  const rx = shot.rx * (0.5 + d * 0.4) * motion;
  return `perspective(${perspective}px) translate3d(${tx.toFixed(2)}%,${ty.toFixed(2)}%,0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${s.toFixed(4)})`;
}
