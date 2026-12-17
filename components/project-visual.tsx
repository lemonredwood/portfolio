import type { CSSProperties } from "react";
import type { ProjectVisual as Visual } from "@/content/types";

/** Inline custom properties for the CSS (bar value, stagger index, counts). */
function vars(values: Record<string, number>): CSSProperties {
  return values as CSSProperties;
}

/**
 * The small chart under a featured project's metric, in the project's line
 * colour (see `ProjectVisual` in content/types.ts for the three kinds). Each
 * is one image for screen readers, described by `visual.label`.
 *
 * The parts grow in when the row scrolls into view (keyed off the row's
 * `data-phase`, see `Reveal`); without JS or with reduced motion they are
 * simply drawn.
 */
export default function ProjectVisual({ visual }: { visual: Visual }) {
  switch (visual.kind) {
    case "bars":
      return (
        <div className="viz viz-bars" role="img" aria-label={visual.label}>
          {visual.bars.map((bar, index) => (
            <span key={bar.label} className="vb" style={vars({ "--v": bar.value, "--i": index })}>
              <span>{bar.label}</span>
              <i />
              <b>{bar.value.toFixed(2)}</b>
            </span>
          ))}
        </div>
      );

    case "variants":
      return (
        <div className="viz" role="img" aria-label={visual.label}>
          <span className="vv">
            <span className="vv-doc">
              <i />
              <i />
              <i />
            </span>
            <span className="vv-arrow">→</span>
            <span className="vv-grid" style={vars({ "--cols": visual.columns })}>
              {Array.from({ length: visual.rows * visual.columns }, (_, index) => (
                <i key={index} style={vars({ "--i": index })} />
              ))}
            </span>
            <span className="vv-arrow">→</span>
            <span className="vv-delta">Δ?</span>
          </span>
          <span className="viz-cap">{visual.caption}</span>
        </div>
      );

    case "route":
      return (
        <div className="viz" role="img" aria-label={visual.label}>
          <span className="vr" style={vars({ "--n": visual.stops.length })}>
            {visual.stops.map((stop, index) => (
              <span
                key={stop.name}
                className={stop.planned ? "vr-stop planned" : "vr-stop"}
                style={vars({ "--i": index })}
              >
                <i />
                <b>{stop.name}</b>
              </span>
            ))}
          </span>
          {visual.caption && <span className="viz-cap">{visual.caption}</span>}
        </div>
      );
  }
}
