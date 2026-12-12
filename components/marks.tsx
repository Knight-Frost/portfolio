/**
 * Pen marks. Each path is drawn by hand with a little wobble and an overshoot
 * where the pen lifts, which is what keeps them reading as ink rather than as
 * geometry. They inherit `currentColor`, so the marigold comes from CSS.
 *
 * `preserveAspectRatio="none"` lets one circle wrap a short "4th" or a long
 * "1,080" without anyone redrawing it.
 */

type MarkProps = { className?: string };

export function Circle({ className }: MarkProps) {
  return (
    <svg className={className} viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M66 6 C 36 3, 8 12, 6 30 C 4 48, 34 56, 64 55 C 94 54, 116 45, 114 28 C 112 12, 88 5, 58 7 C 46 8, 36 10, 30 13"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function Underline({ className }: MarkProps) {
  return (
    <svg className={className} viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden="true">
      <path
        pathLength={1}
        d="M3 10 C 60 5, 120 4, 180 6 C 220 7, 262 9, 297 6 M40 13 C 100 10, 170 10, 250 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** A loose curved arrow, pointing down and to the left: from a margin note toward what it describes. */
export function Arrow({ className }: MarkProps) {
  return (
    <svg className={className} viewBox="0 0 80 70" aria-hidden="true">
      <path
        d="M70 6 C 66 30, 50 50, 14 58 M14 58 L 28 48 M14 58 L 27 66"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
