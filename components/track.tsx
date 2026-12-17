"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * The experience line: a rail that fills as you scroll, lighting each stop as
 * the fill reaches it. Children are the stops (`<li className="stop on">`).
 *
 * The server renders it fully filled with every stop lit, which is what
 * visitors without JS or with reduced motion keep. Otherwise the fill follows
 * the scroll position, up to a line 62% of the way down the window.
 */
export default function Track({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = ref.current;
    if (
      !track ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const stops = Array.from(track.querySelectorAll<HTMLElement>(".stop"));
    let frame = 0;

    const update = () => {
      frame = 0;
      const box = track.getBoundingClientRect();
      const filled = Math.min(
        1,
        Math.max(0, (window.innerHeight * 0.62 - box.top) / box.height),
      );
      track.style.setProperty("--p", filled.toFixed(4));
      for (const stop of stops) {
        stop.classList.toggle("on", filled * box.height >= stop.offsetTop + 10);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="track" style={{ "--p": 1 } as CSSProperties}>
      <div className="rail" aria-hidden="true">
        <i />
      </div>
      <ol className="stops">{children}</ol>
    </div>
  );
}
