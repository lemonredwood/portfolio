import type { CSSProperties } from "react";
import type { LineId } from "@/content/types";

/** Line colour and text-in-that-colour for each metro line (tokens in globals.css). */
const LINE_COLORS: Record<LineId, { readonly color: string; readonly text: string }> = {
  main: { color: "var(--line)", text: "var(--ink)" },
  ml: { color: "var(--red)", text: "var(--red-t)" },
  search: { color: "var(--amber)", text: "var(--amber-t)" },
  llm: { color: "var(--blue)", text: "var(--blue-t)" },
  data: { color: "var(--green)", text: "var(--green-t)" },
};

/** Sets `--c` (the line's colour) and `--ct` (text in that colour) for the CSS to use. */
export function lineStyle(line: LineId): CSSProperties {
  const { color, text } = LINE_COLORS[line];
  return { "--c": color, "--ct": text } as CSSProperties;
}

/** Props that open a link in a new tab when it leaves the site. */
export function externalProps(href: string) {
  return href.startsWith("http")
    ? ({ target: "_blank", rel: "noreferrer" } as const)
    : {};
}
