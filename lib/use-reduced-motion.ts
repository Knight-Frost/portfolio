"use client";

import { useEffect, useState } from "react";

/**
 * Tracks prefers-reduced-motion for the handful of places that need it in
 * React-land -- chiefly deciding whether a programmatic scroll should animate.
 *
 * Starts false so the server and first client render agree; the effect
 * corrects it before any user interaction can occur.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return reduced;
}
