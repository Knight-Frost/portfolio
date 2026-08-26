"use client";

import { useEffect, useRef } from "react";
import { PROJECT_KEYS, ACCENT, INK, type ProjectKey } from "@/lib/tokens";
import { cameraStore, setCameraUpdater } from "@/lib/camera-store";
import { SHOTS, clamp, ease, smooth, planeTransform, type SceneKey } from "@/lib/camera";

type Props = {
  children: React.ReactNode;
  /** Global camera strength, 0 to 1.6. The design's chosen value is 0.9. */
  motionIntensity?: number;
  /** Depth separation between planes, 0 to 1.6. */
  depth?: number;
  filmGrain?: boolean;
};

/**
 * The scroll-scrubbed camera.
 *
 * This is the one place in the app that manipulates the DOM directly, and it
 * does so on purpose. Everything it touches -- plane transforms, beat opacity,
 * the navigator's fade -- changes on every scroll frame. Driving those through
 * React state would re-render the entire page tree 60 times a second to
 * produce style changes React would then have to diff. Instead the tree is
 * rendered once (mostly as server components), and this loop writes styles
 * onto the nodes it finds by data attribute.
 *
 * The contract with the markup is entirely in data attributes:
 *
 *   [data-scene="camp"]     a pinned section; the value keys into SHOTS
 *   [data-origin]           transform-origin, so the zoom converges on an object
 *   [data-perspective]      focal length for this scene's planes, in px
 *   [data-cut]              "circle" | "wipe", the match cut into this scene
 *   [data-stage]            the sticky child that holds the viewport
 *   [data-plane="1.9"]      a depth plane; the value is its depth factor
 *   [data-pass="left"]      Camp's passing slabs, which sweep out of frame
 *   [data-cutmask]          the wrapper the match-cut clip-path is applied to
 *   [data-horizon]          FutureYou's bloom, brightened by the simulator
 *   [data-beat][data-in][data-out][data-y]   a cross-fading text block
 *   [data-reveal]           a static-section element, revealed once on entry
 */
export function Cinematic({ children, motionIntensity = 0.9, depth = 1, filmGrain = true }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = reducedQuery.matches;

    root.style.setProperty("--motion", String(reduced ? 0 : motionIntensity));
    root.style.setProperty("--grain", filmGrain ? "0.04" : "0");

    /* --------------------------------------------------------- the loop --- */

    function update() {
      if (!root) return;
      const vh = window.innerHeight;
      const vw = window.innerWidth;

      // Narrow viewports get half the camera strength and roughly half the
      // depth separation: the same curves at full strength read as motion
      // sickness on a phone held close to the face.
      const m = reduced ? 0 : motionIntensity * (vw < 820 ? 0.5 : 1);
      const dScale = reduced ? 0 : depth * (vw < 820 ? 0.55 : 1);

      let active: HTMLElement | null = null;

      root.querySelectorAll<HTMLElement>("[data-scene]").forEach((scene) => {
        const r = scene.getBoundingClientRect();
        const visible = r.bottom > -80 && r.top < vh + 80;

        // Offscreen scenes are hidden outright and their planes are
        // de-promoted. Four full-screen blurred rasters per scene is a real
        // compositing cost; not paying it for the scenes nobody can see is
        // most of this page's scroll performance.
        //
        // The guard matters: `will-change` is written only when a scene
        // crosses the visibility boundary, never per frame. Rewriting it every
        // frame would defeat it -- the browser treats each assignment as a
        // fresh hint and re-evaluates the layer.
        const wasVisible = scene.dataset.visible === "1";
        if (visible !== wasVisible) {
          scene.dataset.visible = visible ? "1" : "0";
          const stage = scene.querySelector<HTMLElement>("[data-stage]");
          if (stage) stage.style.visibility = visible ? "visible" : "hidden";
          scene.querySelectorAll<HTMLElement>("[data-plane]").forEach((plane) => {
            plane.style.willChange = visible ? "transform" : "auto";
          });
        }
        if (!visible) return;

        // p: 0 the instant the stage pins, 1 the instant it unpins.
        const span = Math.max(1, r.height - vh);
        const p = clamp(-r.top / span);

        const key = (scene.dataset.scene || "contact") as SceneKey;
        const shot = (SHOTS[key] || SHOTS.contact)(p);
        const origin = scene.dataset.origin || "50% 50%";
        const perspective = parseFloat(scene.dataset.perspective || "1300") || 1300;

        scene.querySelectorAll<HTMLElement>("[data-plane]").forEach((plane) => {
          const d = parseFloat(plane.dataset.plane || "1") || 1;
          plane.style.transformOrigin = origin;
          plane.style.transform = planeTransform(shot, d, dScale, m, reduced, perspective);
        });

        // Camp's two wedge-shaped slabs sweep sideways out of frame over the
        // first 22% of the scene, as if the camera were passing between them.
        const pass = clamp(p / 0.22);
        scene.querySelectorAll<HTMLElement>("[data-pass]").forEach((el) => {
          const dir = el.dataset.pass === "left" ? -1 : 1;
          el.style.opacity = String(1 - smooth(pass));
          el.style.marginLeft = `${dir * 26 * smooth(pass) * m}%`;
        });

        // Match cut into the scene, over its first 10%.
        //
        // Once the cut has finished the clip is removed entirely rather than
        // left at its fully-open value. A clip-path on this element forces the
        // browser to rasterise the whole group of blurred, transformed planes
        // into one buffer in order to clip it, and holding that for the other
        // 90% of a six-viewport scene is enough to lock up the compositor. A
        // fully-open clip and no clip look identical, so there is nothing to
        // trade away.
        const cut = scene.dataset.cut;
        const mask = scene.querySelector<HTMLElement>("[data-cutmask]");
        if (mask) {
          const c = cut && !reduced ? clamp(p / 0.1) : 1;
          if (c >= 1) {
            if (mask.style.clipPath !== "none") mask.style.clipPath = "none";
          } else {
            mask.style.clipPath =
              cut === "circle"
                ? `circle(${(12 + 150 * ease(c)).toFixed(1)}% at 50% 52%)`
                : `inset(0 ${((1 - ease(c)) * 62).toFixed(1)}% 0 0)`;
          }
        }

        // The one place a control moves the camera's light: the more of the
        // surplus that is invested rather than paid to debt, the brighter the
        // horizon burns, and only once the camera is facing it.
        if (key === "futureyou") {
          const h = scene.querySelector<HTMLElement>("[data-horizon]");
          if (h) {
            h.style.opacity = String(0.14 + 0.5 * (1 - cameraStore.split / 100) * clamp((p - 0.3) / 0.3));
          }
        }

        scene.querySelectorAll<HTMLElement>("[data-beat]").forEach((beat) => {
          const a = parseFloat(beat.dataset.in || "0") || 0;
          const b = parseFloat(beat.dataset.out || "1") || 1;
          const yAmt = parseFloat(beat.dataset.y || "0") || 0;
          const f = 0.05; // fade window, in scene progress

          // Ramp up over `f` after `in`, ramp down over `f` before `out`.
          const o = clamp((p - a) / f) * (1 - clamp((p - (b - f)) / f));
          beat.style.opacity = o.toFixed(3);
          beat.style.transform = reduced
            ? "none"
            : `translateY(${((1 - clamp((p - a) / f)) * yAmt * (m || 1)).toFixed(2)}px)`;
          // A faded-out beat must not intercept clicks meant for the beat
          // fading in over it, and must not be read out by a screen reader.
          beat.style.pointerEvents = o > 0.6 ? "auto" : "none";
          beat.setAttribute("aria-hidden", o < 0.15 ? "true" : "false");

          // A fully-faded beat is taken out of rendering entirely, not just
          // made transparent. Every beat carries a `backdrop-filter`, and a
          // scene stacks up to five of them plus an interactive panel over
          // full-screen blurred artwork. An element at opacity 0 still has its
          // backdrop read back and blurred; `visibility: hidden` does not. At
          // most two beats are legible at once, so this drops four of six
          // backdrop passes per frame for no visual difference.
          const hidden = o <= 0.001;
          const next = hidden ? "hidden" : "visible";
          if (beat.style.visibility !== next) beat.style.visibility = next;
        });

        if (r.top <= vh * 0.4 && r.bottom > vh * 0.5) active = scene;
      });

      cameraStore.activeScene = active;

      /* ---------------------------------------------- fixed chrome state --- */

      const activeKey = active ? ((active as HTMLElement).dataset.scene as ProjectKey | undefined) : undefined;
      const inProject = !!activeKey && PROJECT_KEYS.includes(activeKey);

      const nav = root.querySelector<HTMLElement>("[data-projnav]");
      if (nav) {
        nav.style.opacity = inProject ? "1" : "0";
        nav.style.pointerEvents = inProject ? "auto" : "none";
        nav.style.transform = `translateX(-50%) translateY(${inProject ? "0" : "14px"})`;
        nav.querySelectorAll<HTMLElement>("[data-goto]").forEach((btn) => {
          const on = inProject && btn.dataset.goto === activeKey;
          btn.style.background = on ? ACCENT[activeKey!] : "transparent";
          btn.style.color = on ? "#08090b" : "rgba(242,239,233,0.7)";
        });
      }

      // Header active state. Deliberately coarse: only the three anchored
      // sections are tracked, and whichever has most recently crossed 45vh
      // wins, so the four project scenes all read as "Work".
      let current = "home";
      for (const id of ["work", "about", "contact"]) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= vh * 0.45) current = id;
      }
      root.querySelectorAll<HTMLElement>("[data-nav]").forEach((a) => {
        a.style.color = a.dataset.nav === current ? INK : "rgba(242,239,233,0.62)";
      });
    }

    /* ------------------------------------------------------- scheduling --- */

    let raf: number | null = null;
    const onScroll = () => {
      // Coalesce: many scroll events can fire between two paints, and only the
      // last one's position matters.
      if (raf !== null) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        update();
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // Lets the FutureYou simulator drive the horizon light without scrolling.
    setCameraUpdater(onScroll);

    const onMotionChange = () => {
      reduced = reducedQuery.matches;
      root.style.setProperty("--motion", String(reduced ? 0 : motionIntensity));
      update();
    };
    reducedQuery.addEventListener("change", onMotionChange);

    /* ---------------------------------------------- static-section reveals --- */

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.style.opacity = "1";
          el.style.transform = "none";
          io.unobserve(el); // one-shot: never re-hide on the way back up
        });
      },
      { rootMargin: "-8% 0px -12% 0px" },
    );

    root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el, k) => {
      const delay = (k % 4) * 70;
      el.style.transition = `opacity 780ms ease ${delay}ms, transform 900ms cubic-bezier(0.16,1,0.3,1) ${delay}ms`;
      // The hidden state is applied here, in JS, rather than in CSS. If this
      // effect never runs -- JS disabled, a hydration failure -- the content
      // stays visible instead of being permanently invisible.
      if (!reduced) {
        el.style.opacity = "0";
        el.style.transform = "translateY(20px)";
      }
      io.observe(el);
    });

    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      setCameraUpdater(null);
      reducedQuery.removeEventListener("change", onMotionChange);
      io.disconnect();
      if (raf !== null) cancelAnimationFrame(raf);
      cameraStore.activeScene = null;
    };
  }, [motionIntensity, depth, filmGrain]);

  return (
    <div className="root" ref={rootRef}>
      {children}
    </div>
  );
}
