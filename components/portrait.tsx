"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import portrait from "@/content/portrait.jpg";
import { createLook, type Look } from "./portrait-gl";

type PortraitProps = {
  alt: string;
  /** Tag on top of the portrait, e.g. "You are here". */
  label: string;
};

/** How far the station ring turns at full gaze, in degrees. */
const MAX_TILT = 12;
/** Pointer distance (px) from the portrait that counts as a full gaze. */
const REACH_X = 560;
const REACH_Y = 300;
/** Seconds the gaze takes to cover about two thirds of the way to its target. */
const EASE = 0.14;
/** When the portrait has popped in (and, on phones, scrolled into view). */
const GLANCE_AFTER = 2600;
/**
 * The once-only look round the map: where to look (x, y, each -1 to 1, y
 * down) and for how many ms. Back down the line to Stryker and VIT, then up
 * and down the project branches, then ahead.
 */
const GLANCES: ReadonlyArray<readonly [number, number, number]> = [
  [-0.9, 0.3, 1100],
  [0.5, -0.45, 950],
  [0.5, 0.55, 950],
  [0, 0, 0],
];

const clamp = (value: number) => Math.max(-1, Math.min(1, value));

/**
 * The illustrated portrait on the map's current station, with a "You are
 * here" tag. It pops in as the main line reaches it.
 *
 * It looks around: once the picture loads, a WebGL copy (see portrait-gl)
 * replaces it on screen and turns the face towards a gaze point, while the
 * ring tilts the same way. With a mouse or trackpad, the gaze follows the
 * pointer while it is over the map and returns ahead when it leaves. Once,
 * when the portrait first shows, it glances round the map by itself. Without
 * WebGL only the ring tilts.
 *
 * On narrow screens, where the map scrolls sideways, it scrolls itself into
 * view once the line has reached it, unless the visitor has already started
 * scrolling the map. Reduced motion keeps it still (and centres it straight
 * away on narrow screens).
 */
export default function Portrait({ alt, label }: PortraitProps) {
  const ref = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = ref.current;
    const canvas = canvasRef.current;
    if (!el || !canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: Array<() => void> = [];
    const cleanUp = () => {
      for (const cleanup of cleanups) cleanup();
    };

    const map = el.closest<HTMLElement>(".map");
    if (map && map.scrollWidth > map.clientWidth + 1) {
      const centred = () => {
        const box = map.getBoundingClientRect();
        const me = el.getBoundingClientRect();
        return map.scrollLeft + me.left + me.width / 2 - (box.left + box.width / 2);
      };
      if (reduced) {
        map.scrollLeft = centred();
      } else {
        let touched = false;
        const leave = () => {
          touched = true;
        };
        const events = ["pointerdown", "wheel", "keydown"] as const;
        for (const type of events) map.addEventListener(type, leave, { once: true, passive: true });
        const timer = window.setTimeout(() => {
          if (!touched) map.scrollTo({ left: centred(), behavior: "smooth" });
        }, 1900);
        cleanups.push(() => {
          window.clearTimeout(timer);
          for (const type of events) map.removeEventListener(type, leave);
        });
      }
    }

    if (reduced) return cleanUp;

    // The gaze eases towards its target; it drives the ring and the face.
    const target = { x: 0, y: 0 };
    const gaze = { x: 0, y: 0 };
    let look: Look | null = null;
    let frame = 0;
    let last = 0;

    const render = () => {
      el.style.setProperty("--ty", `${(gaze.x * MAX_TILT).toFixed(2)}deg`);
      el.style.setProperty("--tx", `${(-gaze.y * MAX_TILT).toFixed(2)}deg`);
      look?.draw(gaze.x, gaze.y);
    };
    const tick = (now: number) => {
      const seconds = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      const step = 1 - Math.exp(-seconds / EASE);
      gaze.x += (target.x - gaze.x) * step;
      gaze.y += (target.y - gaze.y) * step;
      render();
      if (Math.abs(target.x - gaze.x) < 0.001 && Math.abs(target.y - gaze.y) < 0.001) {
        frame = 0;
        last = 0;
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    const lookAt = (x: number, y: number) => {
      target.x = x;
      target.y = y;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    cleanups.push(() => cancelAnimationFrame(frame));

    // Swap in the WebGL copy once the picture has loaded.
    const image = el.querySelector("img");
    const start = () => {
      if (!image || look) return;
      look = createLook(canvas, image);
      if (!look) return;
      look.resize();
      render();
      el.dataset.live = "";
    };
    const lost = (event: Event) => {
      event.preventDefault();
      look = null;
      delete el.dataset.live;
    };
    canvas.addEventListener("webglcontextlost", lost);
    if (image?.complete && image.naturalWidth) start();
    else image?.addEventListener("load", start, { once: true });
    const resized = new ResizeObserver(() => {
      look?.resize();
      render();
    });
    resized.observe(canvas);
    cleanups.push(() => {
      canvas.removeEventListener("webglcontextlost", lost);
      image?.removeEventListener("load", start);
      resized.disconnect();
      look?.dispose();
      look = null;
      delete el.dataset.live;
    });

    // Once, after it has popped in and while it is on screen: a look round.
    let timers: number[] = [];
    const stopGlancing = () => {
      for (const timer of timers) window.clearTimeout(timer);
      timers = [];
    };
    let glanced = false;
    const glance = () => {
      glanced = true;
      let at = 0;
      for (const [x, y, hold] of GLANCES) {
        timers.push(window.setTimeout(() => lookAt(x, y), at));
        at += hold;
      }
    };
    const mountedAt = performance.now();
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || glanced) return;
        seen.disconnect();
        const wait = Math.max(0, GLANCE_AFTER - (performance.now() - mountedAt));
        timers.push(window.setTimeout(glance, wait));
      },
      { threshold: 0.6 },
    );
    seen.observe(el);
    cleanups.push(() => {
      seen.disconnect();
      stopGlancing();
    });

    // With a mouse or trackpad: look at the pointer while it is over the map.
    if (map && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const follow = (event: PointerEvent) => {
        glanced = true;
        stopGlancing();
        const box = el.getBoundingClientRect();
        lookAt(
          clamp((event.clientX - (box.left + box.width / 2)) / REACH_X),
          clamp((event.clientY - (box.top + box.height / 2)) / REACH_Y),
        );
      };
      const ahead = () => lookAt(0, 0);
      map.addEventListener("pointermove", follow, { passive: true });
      map.addEventListener("pointerleave", ahead);
      cleanups.push(() => {
        map.removeEventListener("pointermove", follow);
        map.removeEventListener("pointerleave", ahead);
      });
    }

    return cleanUp;
  }, []);

  return (
    <div ref={ref} className="here pop" style={{ "--t": "1.5s" } as CSSProperties}>
      <div className="here-ring">
        <div className="here-photo">
          <Image
            className="here-img"
            src={portrait}
            alt={alt}
            sizes="(max-width: 64rem) 8rem, 12vw"
            loading="eager"
            placeholder="blur"
          />
          <canvas ref={canvasRef} className="here-gl" aria-hidden="true" />
        </div>
      </div>
      <span className="here-tag">{label}</span>
    </div>
  );
}
