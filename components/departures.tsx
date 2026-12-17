"use client";

import { useEffect, useRef, useSyncExternalStore, type CSSProperties } from "react";
import type { BranchLine, DepartureBoard } from "@/content/types";
import { lineStyle } from "./lines";

/** What the letters flip through before they settle. */
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

const clocks = new Map<string, Intl.DateTimeFormat>();

/** The current time in `timeZone`, as "23:41". */
function timeIn(timeZone: string): string {
  let format = clocks.get(timeZone);
  if (!format) {
    format = new Intl.DateTimeFormat("en-IE", {
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
      timeZone,
    });
    clocks.set(timeZone, format);
  }
  return format.format(new Date());
}

/** Check the clock every 10 s; React re-renders only when the minute changes. */
function subscribeToClock(onChange: () => void) {
  const id = window.setInterval(onChange, 10_000);
  return () => window.clearInterval(id);
}

type FlapProps = {
  text: string;
  /** When this cell's first letter settles, in ms after the board starts. */
  delay: number;
  /** Punctuation that screen readers get after the words, e.g. ", ". */
  after?: string;
};

/** A board cell: flipping letters for the eye, the plain words for screen readers. */
function Flap({ text, delay, after = "" }: FlapProps) {
  return (
    <>
      <span aria-hidden="true" data-flap={text} data-delay={delay}>
        {text}
      </span>
      <span className="sr-only">
        {text}
        {after}
      </span>
    </>
  );
}

type DeparturesProps = {
  board: DepartureBoard;
  /** Line names, for each departure's "Calling at" stops. */
  lines: Readonly<Record<BranchLine, string>>;
  email: string;
};

/**
 * Availability as a station departure board: amber letters on black, like
 * Dublin's tram displays, with the local time in the corner. Under each
 * departure, a line of small print says where it calls (the map's line
 * colours) or adds a note, such as the visa.
 *
 * The server renders the finished board (and the station name without a
 * time, which the client fills in). On load, each cell's letters flip through
 * random characters and settle left to right, row by row; the small print
 * rises in after them. Reduced motion skips both.
 */
export default function Departures({ board, lines, email }: DeparturesProps) {
  const rows = useRef<HTMLOListElement>(null);
  const clock = useSyncExternalStore(
    subscribeToClock,
    () => timeIn(board.timeZone),
    () => "",
  );

  useEffect(() => {
    const list = rows.current;
    if (!list || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Change React's own text nodes rather than replacing them.
    const cells = Array.from(list.querySelectorAll<HTMLElement>("[data-flap]")).flatMap((el) =>
      el.firstChild instanceof Text
        ? [{ node: el.firstChild, text: el.dataset.flap ?? "", delay: Number(el.dataset.delay ?? 0) }]
        : [],
    );
    const start = performance.now() + 250;
    let last = 0;
    let frame = requestAnimationFrame(function flip(now) {
      // About 20 flips a second, like the real thing; not every frame.
      if (now - last >= 50) {
        last = now;
        let settled = true;
        for (const cell of cells) {
          let shown = "";
          for (let i = 0; i < cell.text.length; i++) {
            const char = cell.text[i];
            if (char === " " || now >= start + cell.delay + i * 38) {
              shown += char;
            } else {
              shown += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
              settled = false;
            }
          }
          cell.node.nodeValue = shown;
        }
        if (settled) return;
      }
      frame = requestAnimationFrame(flip);
    });
    return () => {
      cancelAnimationFrame(frame);
      // Never leave a half-flipped board behind.
      for (const cell of cells) cell.node.nodeValue = cell.text;
    };
  }, []);

  return (
    <div className="board">
      <p className="board-head">
        <span className="board-title">{board.title}</span>
        <span className="board-live">
          <i aria-hidden="true" />
          {board.place}
          {clock && <span className="board-clock">{clock}</span>}
        </span>
      </p>
      <div className="board-body">
        <p className="board-cols" aria-hidden="true">
          {board.columns.map((column) => (
            <span key={column}>{column}</span>
          ))}
        </p>
        <ol ref={rows} className="board-rows">
          {board.rows.map((row, index) => (
            <li key={row.destination} style={{ "--row": index } as CSSProperties}>
              <span className="b-time">
                <Flap text={row.time} delay={index * 300} after=", " />
              </span>
              <span className="b-dest">
                <Flap text={row.destination} delay={index * 300 + 90} after=", " />
              </span>
              <span className={row.open ? "b-status is-open" : "b-status"}>
                <Flap text={row.status} delay={index * 300 + 180} after=". " />
              </span>
              {row.callingAt && (
                <div className="b-more">
                  <span className="b-label">
                    {board.callingAt}
                    <span className="sr-only">:</span>
                  </span>
                  <ul className="b-stops">
                    {row.callingAt.map((line) => (
                      <li key={line} style={lineStyle(line)}>
                        <i aria-hidden="true" />
                        {lines[line]}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {(row.tag || row.note) && (
                <p className="b-more">
                  {row.tag && (
                    <span className="b-tag">
                      {row.tag}
                      {row.note && <span className="sr-only">: </span>}
                    </span>
                  )}
                  {row.note}
                </p>
              )}
            </li>
          ))}
        </ol>
      </div>
      <p className="board-foot">
        <span>{board.enquiries}</span>
        <a href={`mailto:${email}`}>{email}</a>
      </p>
    </div>
  );
}
