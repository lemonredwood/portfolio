import type { CSSProperties } from "react";
import { profile } from "@/content/profile";
import Portrait from "./portrait";

/** Animation timing for one map element: `--t` delay, plus any extras. */
function at(delay: string, extra: Record<string, string> = {}): CSSProperties {
  return { "--t": delay, ...extra } as CSSProperties;
}

/**
 * The hero's metro map, drawn on as the page loads: the career is the white
 * main line (VIT → Stryker → Trinity → the next stop), and each area of work
 * branches off it in its own colour. Hovering a line dims the others.
 *
 * The current station is the visitor's "You are here": an illustrated
 * portrait sits on it (see `Portrait`), and the branches leave from under it.
 *
 * The words come from `profile.map`; their positions are hand-placed for the
 * current wording. The animations are CSS and SMIL only (see globals.css),
 * all switched off for reduced motion. On narrow screens the map keeps a
 * readable size and scrolls sideways, so the wrapper is focusable for
 * keyboard scrolling.
 */
export default function MetroMap() {
  const { map, lines } = profile;

  return (
    <div className="map" role="region" aria-label="Career map" tabIndex={0}>
      <div className="map-canvas">
        <svg viewBox="0 0 1200 350" role="img" aria-label={map.description}>
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Machine learning branch, off the interchange */}
            <g className="ln">
              <path className="draw sR" pathLength={1} style={at(".8s", { "--d": ".6s" })} d="M380 245 L430 295 H672" strokeWidth={10} />
              <circle className="st pop" style={at("1.05s")} cx={500} cy={295} r={9} strokeWidth={4} />
              <circle className="st pop" style={at("1.3s")} cx={650} cy={295} r={9} strokeWidth={4} />
              <g stroke="none">
                <text className="n fade" style={at("1.05s", { fontSize: "16px" })} x={500} y={270} textAnchor="middle">{map.mlStops[0].name}</text>
                <text className="d fade" style={at("1.05s")} x={500} y={332} textAnchor="middle">{map.mlStops[0].detail}</text>
                <text className="n fade" style={at("1.3s", { fontSize: "16px" })} x={650} y={270} textAnchor="middle">{map.mlStops[1].name}</text>
                <text className="d fade" style={at("1.3s")} x={650} y={332} textAnchor="middle">{map.mlStops[1].detail}</text>
                <text className="l tR fade" style={at("1.4s")} x={688} y={300}>{lines.ml}</text>
              </g>
            </g>

            {/* Search & NLP branch */}
            <g className="ln">
              <path className="draw sA" pathLength={1} style={at("1.7s", { "--d": ".5s" })} d="M800 165 L908 57 H960" strokeWidth={10} />
              <circle className="st pop" style={at("2.15s")} cx={950} cy={57} r={9} strokeWidth={4} />
              <g stroke="none">
                <text className="l tA fade" style={at("2.15s")} x={974} y={36}>{lines.search}</text>
                <text className="n fade" style={at("2.15s")} x={974} y={59}>{map.search.name}</text>
                <text className="d fade" style={at("2.15s")} x={974} y={79}>{map.search.detail}</text>
              </g>
            </g>

            {/* LLM evaluation branch */}
            <g className="ln">
              <path className="draw sB" pathLength={1} style={at("1.8s", { "--d": ".5s" })} d="M800 165 L880 245 H960" strokeWidth={10} />
              <circle className="st pop" style={at("2.25s")} cx={950} cy={245} r={9} strokeWidth={4} />
              <g stroke="none">
                <text className="l tB fade" style={at("2.25s")} x={974} y={224}>{lines.llm}</text>
                <text className="n fade" style={at("2.25s")} x={974} y={247}>{map.llm.name}</text>
                <text className="d fade" style={at("2.25s")} x={974} y={267}>{map.llm.detail}</text>
              </g>
            </g>

            {/* Data engineering branch */}
            <g className="ln">
              <path className="draw sG" pathLength={1} style={at("1.9s", { "--d": ".55s" })} d="M800 165 V275 L830 305 H960" strokeWidth={10} />
              <circle className="st pop" style={at("2.4s")} cx={950} cy={305} r={9} strokeWidth={4} />
              <g stroke="none">
                <text className="l tG fade" style={at("2.4s")} x={974} y={298}>{lines.data}</text>
                <text className="n fade" style={at("2.4s")} x={974} y={320}>{map.data.name}</text>
                <text className="d fade" style={at("2.4s")} x={974} y={340}>{map.data.detail}</text>
              </g>
            </g>

            {/* Main line: places, then the dotted run to the next stop */}
            <g className="ln">
              <path className="draw sK" pathLength={1} style={at(".2s", { "--d": "1.5s", "--e": "linear" })} d="M90 245 H600 L680 165 H800" strokeWidth={13} />
              <path className="fade sK" style={at("1.9s")} d="M800 165 H1120" strokeWidth={13} strokeDasharray="0.1 26" />
              <circle className="st pop" style={at(".2s")} cx={90} cy={245} r={14} strokeWidth={5} />
              <circle className="st pop" style={at(".8s")} cx={380} cy={245} r={14} strokeWidth={5} />
              <g className="pop" style={at("2.3s")}>
                <circle className="pulse sA" cx={1130} cy={165} r={17} strokeWidth={3} />
                <circle className="st" cx={1130} cy={165} r={17} strokeWidth={5} strokeDasharray="7 5" />
              </g>
              <g className="train" opacity={0}>
                <rect className="car" x={-14} y={-7} width={28} height={14} rx={7} strokeWidth={3} />
                <animateMotion id="trainRun" path="M800 165 H1112" dur="2.8s" begin="3s;trainRun.end+2.4s" calcMode="spline" keyTimes="0;1" keySplines=".45 0 .25 1" />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.82;1" dur="2.8s" begin="3s;trainRun.end+2.4s" />
              </g>
              <g stroke="none">
                <text className="n fade" style={at(".2s")} x={74} y={290}>{map.origin.name}</text>
                <text className="d fade" style={at(".2s")} x={74} y={311}>{map.origin.detail}</text>
                <text className="n fade" style={at(".8s")} x={380} y={200} textAnchor="middle">{map.interchange.name}</text>
                <text className="d fade" style={at(".8s")} x={380} y={220} textAnchor="middle">{map.interchange.detail}</text>
                <text className="n fade" style={at("1.7s")} x={704} y={124} textAnchor="end">{map.current.name}</text>
                <text className="d fade" style={at("1.7s")} x={704} y={145} textAnchor="end">{map.current.detail}</text>
                <text className="n fade" style={at("2.3s")} x={1150} y={117} textAnchor="end">{map.next.name}</text>
                <text className="d fade" style={at("2.3s")} x={1150} y={139} textAnchor="end">{map.next.detail}</text>
              </g>
            </g>
          </g>
        </svg>
        <Portrait alt={profile.portraitAlt} label={map.here} />
      </div>
    </div>
  );
}
