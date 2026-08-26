/**
 * Design tokens that JavaScript needs to read.
 *
 * Everything purely presentational lives in CSS (app/globals.css and the
 * per-component CSS Modules). Only values the camera loop or an interactive
 * module has to compute with are duplicated here -- accent colours that get
 * written into inline styles, and the scene keys the shot table is indexed by.
 */

export const ACCENT = {
  camp: "#6fcb9f",
  wyncrest: "#f2a93b",
  pathfinder: "#4fc8f0",
  futureyou: "#f5c452",
} as const;

export type ProjectKey = keyof typeof ACCENT;

/** Scene ids that the project navigator tracks, in scroll order. */
export const PROJECT_KEYS: ProjectKey[] = ["camp", "wyncrest", "pathfinder", "futureyou"];

export const PROJECT_NAMES: Record<ProjectKey, string> = {
  camp: "Camp Burnt Gin",
  wyncrest: "Wyncrest",
  pathfinder: "Pathfinder-X",
  futureyou: "FutureYou",
};

/** Semantic colours shared by the interactive modules. */
export const POSITIVE = "#8fd6b4";
export const NEGATIVE = "#e88f7a";
export const INK = "#f2efe9";
export const BG = "#08090b";
