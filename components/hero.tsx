import type { CSSProperties } from "react";
import { profile } from "@/content/profile";
import Departures from "./departures";
import { externalProps } from "./lines";
import MetroMap from "./metro-map";

/** One coloured run of the line under the name, with its draw-on timing. */
const NAME_LINE = [
  { stroke: "sK", d: "M6 18 H236", at: ".1s", length: ".5s" },
  { stroke: "sR", d: "M258 18 H338", at: ".62s", length: ".16s" },
  { stroke: "sA", d: "M360 18 H440", at: ".79s", length: ".16s" },
  { stroke: "sB", d: "M462 18 H542", at: ".96s", length: ".16s" },
  { stroke: "sG", d: "M564 18 H644", at: "1.13s", length: ".16s" },
];

/**
 * The metro line under the name: the career in white, then one segment per
 * branch line, ending at an open station, drawn on as the page loads (the
 * same mark as the share card).
 */
function NameLine() {
  return (
    <svg className="name-line" viewBox="0 0 690 36" aria-hidden="true" focusable="false">
      <g fill="none" strokeLinecap="round" strokeWidth={12}>
        {NAME_LINE.map((run) => (
          <path
            key={run.stroke}
            className={`draw ${run.stroke}`}
            pathLength={1}
            d={run.d}
            style={{ "--t": run.at, "--d": run.length, "--e": "linear" } as CSSProperties}
          />
        ))}
      </g>
      <circle
        className="st pop"
        cx={672}
        cy={18}
        r={11}
        strokeWidth={6}
        style={{ "--t": "1.3s" } as CSSProperties}
      />
    </svg>
  );
}

/**
 * Name and headline beside a departure board (availability) and the main
 * links; the career metro map below, then the short story behind it.
 */
export default function Hero() {
  return (
    <div className="wrap">
      <section className="hero" aria-label="Introduction">
        <div>
          <div className="nameplate">
            <h1>{profile.name}</h1>
            <NameLine />
          </div>
          <p className="role">
            {profile.headline} · {profile.role}
          </p>
          <p className="lede">{profile.tagline}</p>
        </div>
        <div className="side">
          <Departures board={profile.departures} lines={profile.lines} email={profile.email} />
          <div className="ctas">
            <a className="btn" href={profile.resumeUrl} download>
              Download resume
            </a>
            <ul className="links">
              {profile.socials.map((social) => (
                <li key={social.platform}>
                  <a href={social.href} {...externalProps(social.href)}>
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <MetroMap />
      <p className="story">{profile.intro}</p>
    </div>
  );
}
