import type { CSSProperties } from "react";
import type { BranchLine } from "@/content/types";

/** Each line's way in: from the left edge, a 45° bend, then into the station. */
const RUNS: ReadonlyArray<{
  line: BranchLine | "main";
  stroke: string;
  text: string;
  d: string;
  /** Where the line's name sits, if it has one. */
  label?: { x: number; y: number };
}> = [
  { line: "main", stroke: "sK", text: "tK", d: "M0 210 H432" },
  { line: "llm", stroke: "sB", text: "tB", d: "M0 50 H150 L274 174 H432", label: { x: 6, y: 36 } },
  { line: "search", stroke: "sA", text: "tA", d: "M0 130 H180 L242 192 H432", label: { x: 6, y: 116 } },
  { line: "ml", stroke: "sR", text: "tR", d: "M0 290 H180 L242 228 H432", label: { x: 6, y: 320 } },
  { line: "data", stroke: "sG", text: "tG", d: "M0 370 H150 L274 246 H432", label: { x: 6, y: 400 } },
];

type TerminusProps = {
  /** Branch line names, e.g. "Machine learning". */
  lines: Readonly<Record<BranchLine, string>>;
  name: string;
  detail: string;
};

/**
 * The end of the line, beside the contact heading: the career line and every
 * project line run in from the left, bundle together and stop at one station,
 * the visitor's team, as a train pulls in.
 *
 * Decorative (the heading says the same). Inside a Reveal, whose data-phase
 * starts the drawing when it scrolls into view; otherwise it is drawn
 * finished, with the train already in.
 */
export default function Terminus({ lines, name, detail }: TerminusProps) {
  return (
    <svg className="term-map" viewBox="0 0 690 420" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="term-fade" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="110" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity={0} />
          <stop offset="1" stopColor="#fff" />
        </linearGradient>
        <mask id="term-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="690" height="420">
          <rect width="690" height="420" fill="url(#term-fade)" />
        </mask>
      </defs>

      {/* The lines fade in from the left, as if from further up the page. */}
      <g mask="url(#term-mask)" fill="none" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round">
        {RUNS.map((run, index) => (
          <path
            key={run.line}
            className={`term-run ${run.stroke}`}
            pathLength={1}
            d={run.d}
            style={{ "--i": index } as CSSProperties}
          />
        ))}
        <g className="term-train">
          <rect className="car" x={338} y={200} width={60} height={20} rx={10} strokeWidth={3} />
          <rect className="term-window" x={351} y={206} width={9} height={7} rx={2} />
          <rect className="term-window" x={364} y={206} width={9} height={7} rx={2} />
          <rect className="term-window" x={377} y={206} width={9} height={7} rx={2} />
        </g>
      </g>

      {RUNS.map((run) =>
        run.label && run.line !== "main" ? (
          <text key={run.line} className={`term-line ${run.text}`} x={run.label.x} y={run.label.y}>
            {lines[run.line]}
          </text>
        ) : null,
      )}

      <rect className="term-ping" x={415} y={158} width={34} height={104} rx={17} strokeWidth={4} />
      <rect className="st term-station" x={415} y={158} width={34} height={104} rx={17} strokeWidth={6} />
      <text className="term-name" x={474} y={205}>
        {name}
      </text>
      <text className="term-detail" x={475} y={235}>
        {detail}
      </text>
    </svg>
  );
}
