import type { CSSProperties } from "react";
import type { ShiftFigure as ShiftFigureContent } from "@/content/types";

/** How far right the raw curve sits from the normalised one, in figure units. */
const SHIFT = 130;

// Gaussian curves on a 400 × 150 grid, baseline at y = 136. They are a
// schematic: the shapes are illustrative, not fitted to data.
const TRAINING = "M8 135.9 L12 135.9 L16 135.8 L20 135.7 L24 135.6 L28 135.4 L32 135.2 L36 134.9 L40 134.5 L44 134.0 L48 133.4 L52 132.5 L56 131.5 L60 130.2 L64 128.6 L68 126.6 L72 124.3 L76 121.6 L80 118.4 L84 114.8 L88 110.6 L92 106.1 L96 101.0 L100 95.6 L104 89.9 L108 83.9 L112 77.8 L116 71.7 L120 65.7 L124 60.0 L128 54.8 L132 50.2 L136 46.3 L140 43.3 L144 41.2 L148 40.1 L152 40.1 L156 41.2 L160 43.3 L164 46.3 L168 50.2 L172 54.8 L176 60.0 L180 65.7 L184 71.7 L188 77.8 L192 83.9 L196 89.9 L200 95.6 L204 101.0 L208 106.1 L212 110.6 L216 114.8 L220 118.4 L224 121.6 L228 124.3 L232 126.6 L236 128.6 L240 130.2 L244 131.5 L248 132.5 L252 133.4 L256 134.0 L260 134.5 L264 134.9 L268 135.2 L272 135.4 L276 135.6 L280 135.7 L284 135.8 L288 135.9 L292 135.9 L296 135.9 L300 136.0 L304 136.0 L308 136.0 L312 136.0 L316 136.0 L320 136.0 L324 136.0 L328 136.0 L332 136.0 L336 136.0 L340 136.0 L344 136.0 L348 136.0 L352 136.0 L356 136.0 L360 136.0 L364 136.0 L368 136.0 L372 136.0 L376 136.0 L380 136.0 L384 136.0 L388 136.0 L392 136.0 L392 136 L8 136 Z";
const NORMALISED_AREA = "M8 136.0 L12 136.0 L16 136.0 L20 135.9 L24 135.9 L28 135.8 L32 135.8 L36 135.7 L40 135.5 L44 135.3 L48 135.0 L52 134.6 L56 134.1 L60 133.4 L64 132.6 L68 131.5 L72 130.1 L76 128.4 L80 126.3 L84 123.8 L88 120.9 L92 117.5 L96 113.6 L100 109.2 L104 104.3 L108 99.0 L112 93.4 L116 87.5 L120 81.4 L124 75.4 L128 69.5 L132 63.9 L136 58.9 L140 54.5 L144 50.9 L148 48.2 L152 46.6 L156 46.0 L160 46.6 L164 48.2 L168 50.9 L172 54.5 L176 58.9 L180 63.9 L184 69.5 L188 75.4 L192 81.4 L196 87.5 L200 93.4 L204 99.0 L208 104.3 L212 109.2 L216 113.6 L220 117.5 L224 120.9 L228 123.8 L232 126.3 L236 128.4 L240 130.1 L244 131.5 L248 132.6 L252 133.4 L256 134.1 L260 134.6 L264 135.0 L268 135.3 L272 135.5 L276 135.7 L280 135.8 L284 135.8 L288 135.9 L292 135.9 L296 136.0 L300 136.0 L304 136.0 L308 136.0 L312 136.0 L316 136.0 L320 136.0 L324 136.0 L328 136.0 L332 136.0 L336 136.0 L340 136.0 L344 136.0 L348 136.0 L352 136.0 L356 136.0 L360 136.0 L364 136.0 L368 136.0 L372 136.0 L376 136.0 L380 136.0 L384 136.0 L388 136.0 L392 136.0 L392 136 L8 136 Z";
const NORMALISED = "M8 136.0 L12 136.0 L16 136.0 L20 135.9 L24 135.9 L28 135.8 L32 135.8 L36 135.7 L40 135.5 L44 135.3 L48 135.0 L52 134.6 L56 134.1 L60 133.4 L64 132.6 L68 131.5 L72 130.1 L76 128.4 L80 126.3 L84 123.8 L88 120.9 L92 117.5 L96 113.6 L100 109.2 L104 104.3 L108 99.0 L112 93.4 L116 87.5 L120 81.4 L124 75.4 L128 69.5 L132 63.9 L136 58.9 L140 54.5 L144 50.9 L148 48.2 L152 46.6 L156 46.0 L160 46.6 L164 48.2 L168 50.9 L172 54.5 L176 58.9 L180 63.9 L184 69.5 L188 75.4 L192 81.4 L196 87.5 L200 93.4 L204 99.0 L208 104.3 L212 109.2 L216 113.6 L220 117.5 L224 120.9 L228 123.8 L232 126.3 L236 128.4 L240 130.1 L244 131.5 L248 132.6 L252 133.4 L256 134.1 L260 134.6 L264 135.0 L268 135.3 L272 135.5 L276 135.7 L280 135.8 L284 135.8 L288 135.9 L292 135.9 L296 136.0 L300 136.0 L304 136.0 L308 136.0 L312 136.0 L316 136.0 L320 136.0 L324 136.0 L328 136.0 L332 136.0 L336 136.0 L340 136.0 L344 136.0 L348 136.0 L352 136.0 L356 136.0 L360 136.0 L364 136.0 L368 136.0 L372 136.0 L376 136.0 L380 136.0 L384 136.0 L388 136.0 L392 136.0";
const RAW = "M8 136.0 L12 136.0 L16 136.0 L20 136.0 L24 136.0 L28 136.0 L32 136.0 L36 136.0 L40 136.0 L44 136.0 L48 136.0 L52 136.0 L56 136.0 L60 136.0 L64 136.0 L68 136.0 L72 136.0 L76 136.0 L80 136.0 L84 136.0 L88 136.0 L92 136.0 L96 136.0 L100 136.0 L104 136.0 L108 136.0 L112 136.0 L116 136.0 L120 136.0 L124 136.0 L128 136.0 L132 136.0 L136 136.0 L140 136.0 L144 136.0 L148 136.0 L152 136.0 L156 136.0 L160 136.0 L164 136.0 L168 136.0 L172 135.9 L176 135.9 L180 135.9 L184 135.8 L188 135.6 L192 135.5 L196 135.2 L200 134.8 L204 134.2 L208 133.5 L212 132.5 L216 131.1 L220 129.4 L224 127.3 L228 124.6 L232 121.4 L236 117.5 L240 113.2 L244 108.2 L248 102.8 L252 97.1 L256 91.1 L260 85.2 L264 79.4 L268 74.2 L272 69.6 L276 66.0 L280 63.5 L284 62.2 L288 62.2 L292 63.5 L296 66.0 L300 69.6 L304 74.2 L308 79.4 L312 85.2 L316 91.1 L320 97.1 L324 102.8 L328 108.2 L332 113.2 L336 117.5 L340 121.4 L344 124.6 L348 127.3 L352 129.4 L356 131.1 L360 132.5 L364 133.5 L368 134.2 L372 134.8 L376 135.2 L380 135.5 L384 135.6 L388 135.8 L392 135.9";

/**
 * Distribution shift, drawn beside the ProCuity workstream: the training
 * patients (grey), a new patient's raw data off to the right (dashed), and the
 * same patient after per-patient normalisation, back on top of the training
 * data (the line colour).
 *
 * The normalised curve starts on top of the raw one and slides home when the
 * experience rail reaches its stop (`.stop.on`, see `Track`). Without JS, with
 * reduced motion and in print, it is simply drawn in place.
 */
export default function ShiftFigure({ figure }: { figure: ShiftFigureContent }) {
  return (
    <figure className="shift">
      <svg viewBox="0 0 400 150" role="img" aria-label={figure.label}>
        <defs>
          <marker id="shift-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" className="sh-head" />
          </marker>
        </defs>
        <line className="sh-axis" x1={8} y1={136} x2={392} y2={136} />
        <path className="sh-train" d={TRAINING} />
        <path className="sh-raw" d={RAW} />
        <g className="sh-norm" style={{ "--shift": `${SHIFT}px` } as CSSProperties}>
          <path className="sh-norm-area" d={NORMALISED_AREA} />
          <path className="sh-norm-line" d={NORMALISED} />
        </g>
        <path className="sh-arrow" d="M262 66 C248 50, 228 46, 206 52" markerEnd="url(#shift-arrow)" />
      </svg>
      <figcaption>
        <span className="sh-key">
          <i className="k-train" aria-hidden="true" />
          {figure.training}
        </span>
        <span className="sh-key">
          <i className="k-raw" aria-hidden="true" />
          {figure.raw}
        </span>
        <span className="sh-key">
          <i className="k-norm" aria-hidden="true" />
          {figure.normalised}
        </span>
        <small>{figure.note}</small>
      </figcaption>
    </figure>
  );
}
