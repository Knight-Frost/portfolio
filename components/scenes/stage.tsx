import Image from "next/image";

/**
 * Shared scaffolding for a pinned scene.
 *
 * A scene is a tall <section> (the scroll runway) containing a sticky stage
 * that holds the viewport while the runway scrolls past. The camera reads the
 * section's rect to derive progress, so the section's height is what sets how
 * long the shot lasts.
 */

type SceneProps = {
  id: string;
  /** Keys into the SHOTS table in lib/camera.ts. */
  scene: string;
  /** transform-origin, so the zoom converges on an object rather than the frame. */
  origin: string;
  /** Scroll runway height, e.g. "620vh". */
  height: string;
  /** Match cut into this scene. */
  cut?: "circle" | "wipe";
  /** Focal length for this scene's planes, in px. Longer flattens the rotation. */
  perspective?: number;
  accent?: string;
  label: string;
  children: React.ReactNode;
};

export function Scene({ id, scene, origin, height, cut, perspective = 1300, accent, label, children }: SceneProps) {
  return (
    <section
      id={id}
      className="scene"
      style={{ height, ...(accent ? ({ "--accent": accent } as React.CSSProperties) : null) }}
      data-scene={scene}
      data-origin={origin}
      data-cut={cut}
      data-perspective={perspective}
      aria-label={label}
    >
      {children}
    </section>
  );
}

export function Stage({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`stage ${className}`.trim()} data-stage>
      {children}
    </div>
  );
}

/* --------------------------------------------------------------- planes --- */

type PlanesProps = {
  /** Applied to the wrapper the match-cut clip-path animates. */
  cutmask?: boolean;
  children: React.ReactNode;
};

export function Planes({ cutmask, children }: PlanesProps) {
  return (
    <div className="planes" {...(cutmask ? { "data-cutmask": "" } : null)}>
      {children}
    </div>
  );
}

type PlaneProps = {
  src: string;
  /** Depth factor: ~0.4 atmosphere, 1 subject, 1.8-2.3 foreground. */
  depth: number;
  /** Only the subject plane carries the description; the rest are decorative. */
  alt?: string;
  priority?: boolean;
  filter?: string;
  /**
   * Oversize the plane beyond the frame. Used for the atmosphere layer, whose
   * heavy blur would otherwise show a soft edge as the camera rotates.
   */
  bleed?: boolean;
};

/**
 * One depth plane. Every plane in a scene points at the same file: the browser
 * fetches and decodes it once and shares the result, so the extra planes cost
 * compositing rather than bandwidth.
 *
 * The transform lives on a wrapper rather than on the <img> itself. next/image
 * in `fill` mode owns the image's own width and height outright and rejects
 * any attempt to set them, so oversizing the atmosphere layer has to happen on
 * an element it does not control. Putting `data-plane` on that same wrapper
 * keeps one node per plane for the camera to write to.
 */
export function Plane({ src, depth, alt, priority, filter, bleed }: PlaneProps) {
  return (
    <div
      className="plane"
      aria-hidden={alt ? undefined : true}
      data-plane={depth}
      style={bleed ? { inset: "-6%", width: "112%", height: "112%" } : undefined}
    >
      <Image
        src={src}
        alt={alt ?? ""}
        fill
        sizes="100vw"
        priority={priority}
        loading={priority ? undefined : "lazy"}
        style={{ filter, objectFit: "cover" }}
      />
    </div>
  );
}

type ClippedPlaneProps = {
  src: string;
  depth: number;
  /** The band of the frame this plane is cut down to. */
  clipPath: string;
  filter?: string;
  /** Camp only: marks a slab that sweeps out of frame as the camera enters. */
  pass?: "left" | "right";
};

/**
 * A foreground plane cut down to a band or wedge. The clip lives on the
 * wrapper and the image fills it, so the crop stays fixed to the frame while
 * the image drifts inside it -- which is what sells it as a nearer object
 * rather than a moving cutout.
 */
export function ClippedPlane({ src, depth, clipPath, filter, pass }: ClippedPlaneProps) {
  return (
    <div
      className="plane-clip"
      aria-hidden="true"
      style={{ clipPath }}
      data-plane={depth}
      {...(pass ? { "data-pass": pass } : null)}
    >
      <Image src={src} alt="" fill sizes="100vw" loading="lazy" style={{ filter, objectFit: "cover" }} />
    </div>
  );
}

/* ---------------------------------------------------------------- beats --- */

type BeatProps = {
  /** Scene progress at which this beat begins to fade in. */
  in: number;
  /** Scene progress at which it has finished fading out. */
  out: number;
  /** Pixels of upward travel during the fade-in. */
  y: number;
  className?: string;
  children: React.ReactNode;
};

export function Beat({ in: inV, out, y, className = "beat", children }: BeatProps) {
  return (
    <div className={className} data-beat data-in={inV} data-out={out} data-y={y}>
      {children}
    </div>
  );
}
