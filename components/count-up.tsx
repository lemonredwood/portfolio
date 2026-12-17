"use client";

import { useEffect, useState } from "react";
import { useInView } from "./hooks/use-in-view";

/** A plain number such as "16" or "0.43"; group 1 holds the decimals. */
const PLAIN_NUMBER = /^\d+(?:\.(\d+))?$/;
const DURATION_MS = 1000;
const easeOut = (t: number) => 1 - (1 - t) ** 3;

/**
 * A metric that counts up from zero as it scrolls into view.
 *
 * The server renders the final value, so it reads correctly without JS, for
 * reduced-motion users, and when it is already on screen at load: only a
 * number that starts below the fold is reset to zero and animated. Anything
 * that isn't a plain number is shown exactly as written.
 */
export default function CountUp({ value }: { value: string }) {
  const { ref, phase } = useInView<HTMLElement>();
  const match = PLAIN_NUMBER.exec(value);
  const target = match ? Number(value) : null;
  const decimals = match?.[1]?.length ?? 0;
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (target === null || phase !== "revealed") return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION_MS);
      setProgress(t);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [phase, target]);

  const shown =
    target === null || phase === "idle"
      ? value
      : (target * easeOut(progress)).toFixed(decimals);

  return <strong ref={ref}>{shown}</strong>;
}
