import { profile } from "@/content/profile";
import { lineStyle } from "./lines";
import Reveal from "./reveal";

/** Skill groups, each on its line's colour, with where they were used. */
export default function Skills() {
  return (
    <section className="wrap skills" id="skills" aria-labelledby="skills-title">
      <h2 className="title" id="skills-title">
        Skills
      </h2>
      <p className="kicker">Each group lists where I&apos;ve actually used it.</p>
      <div className="sk">
        {profile.skills.map((group, index) => (
          <Reveal key={group.name} className="sk-g" delayMs={(index % 2) * 80} style={lineStyle(group.line)}>
            <div>
              <h3>{group.name}</h3>
              <ul className="chips">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
              <p className="used">
                <b>Used in:</b> {group.usedIn}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
