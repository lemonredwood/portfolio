"use client";

import type { CSSProperties, ReactNode, RefObject } from "react";
import { useInView } from "./hooks/use-in-view";

type RevealProps = {
  children: ReactNode;
  /** Extra classes for the wrapper (layout, spacing, etc.). */
  className?: string;
  /** Inline styles for the wrapper, e.g. a line colour. */
  style?: CSSProperties;
  /** Stagger the reveal by this many milliseconds. */
  delayMs?: number;
  /** Render a list item instead of a div. */
  as?: "div" | "li";
};

/**
 * Tasteful, reduced-motion-safe scroll reveal.
 *
 * Renders its children in a plain block that is fully visible on the server,
 * with JS disabled, and for reduced-motion users. Once JS mounts, only
 * elements confirmed to be *off-screen* are parked at `opacity-0
 * translate-y-2` (applied without a transition, so nothing visibly
 * disappears); entering the viewport then fades and lifts them up — ≤8px
 * over 500ms. Content already on screen at mount is left completely alone.
 */
export default function Reveal({
  children,
  className = "",
  style,
  delayMs = 0,
  as = "div",
}: RevealProps) {
  const { ref, phase } = useInView<HTMLElement>();

  const motion =
    phase === "pending"
      ? "translate-y-2 opacity-0"
      : phase === "revealed"
        ? "translate-y-0 opacity-100 transition duration-500 ease-out"
        : "";

  const props = {
    className: `${className} ${motion}`.trim(),
    // Lets CSS start inner animations (e.g. project charts) on reveal.
    "data-phase": phase,
    style:
      delayMs && phase === "revealed"
        ? { ...style, transitionDelay: `${delayMs}ms` }
        : style,
  };

  return as === "li" ? (
    <li ref={ref as RefObject<HTMLLIElement | null>} {...props}>
      {children}
    </li>
  ) : (
    <div ref={ref as RefObject<HTMLDivElement | null>} {...props}>
      {children}
    </div>
  );
}
