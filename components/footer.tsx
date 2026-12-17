import { profile } from "@/content/profile";
import type { LineId } from "@/content/types";
import { lineStyle } from "./lines";

/**
 * A run of line over each column, in the same order as the line under the
 * name at the top of the page, so the page ends the way it starts. Decoration
 * only: here the colours don't stand for areas of work.
 */
const COLUMN_LINES: readonly LineId[] = ["main", "ml", "search", "llm", "data"];

/** Education, recognition, certificates, volunteering and societies. */
export default function Footer() {
  const degrees = profile.education.filter((entry) => entry.degree);
  const line = (index: number) => lineStyle(COLUMN_LINES[index % COLUMN_LINES.length]);

  return (
    <footer className="band foot">
      <div className="wrap">
        <div className="foot-grid">
          <section style={line(0)}>
            <h2>Education</h2>
            <ul>
              {degrees.map((entry) => (
                <li key={entry.institution}>
                  <b>{entry.institution}</b>
                  {entry.degree}
                  {entry.detail && <span>{entry.detail}</span>}
                  {entry.period && <span>{entry.period}</span>}
                </li>
              ))}
            </ul>
          </section>

          <section style={line(1)}>
            <h2>Recognition</h2>
            <ul>
              {profile.recognition.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section style={line(2)}>
            <h2>Certifications</h2>
            <ul>
              {profile.certificates.map((cert) => (
                <li key={cert.name}>
                  <b>{cert.name}</b>
                  <span>
                    {cert.issuer}, {cert.year}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section style={line(3)}>
            <h2>Volunteering</h2>
            <ul>
              {profile.volunteering.map((item) => (
                <li key={item.name}>
                  <b>{item.name}</b>
                  {item.detail}
                  <span>{item.year}</span>
                </li>
              ))}
            </ul>
          </section>

          <section style={line(4)}>
            <h2>Societies</h2>
            <ul>
              {profile.societies.map((society) => (
                <li key={society.name}>
                  {society.name}
                  {society.role && <span>{society.role}</span>}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="colophon">
          <p className="colophon-name">
            <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
              <path d="M4.5 16H12.5" className="sK" />
              <path d="M19.5 13L23 9.5H27.5" className="sA" />
              <path d="M19.5 19L23 22.5H27.5" className="sG" />
              <circle className="st" cx="16.5" cy="16" r="4.3" />
            </svg>
            © 2026 {profile.name}
          </p>
          <p>Built with Next.js · Deployed on Vercel</p>
          <a className="to-top" href="#main">
            Back to the start <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
