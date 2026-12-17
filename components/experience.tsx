import { profile } from "@/content/profile";
import ShiftFigure from "./shift-figure";
import Track from "./track";

/**
 * Experience on its own band: each role's workstreams are stops on a line
 * that fills as you scroll (see `Track`). A workstream can carry a diagram,
 * drawn beside its text.
 */
export default function Experience() {
  return (
    <div className="band">
      <section className="wrap xp" id="experience" aria-labelledby="xp-title">
        <h2 className="title" id="xp-title">
          Experience
        </h2>
        {profile.experience.map((role) => (
          <article key={`${role.company} ${role.title}`}>
            <header className="xp-head">
              <div>
                <h3>{role.company}</h3>
                <p>
                  {role.title}
                  {role.location && ` · ${role.location}`}
                </p>
              </div>
              <span>{role.period}</span>
            </header>
            <Track>
              {role.workstreams.map((ws) => (
                <li key={ws.name} className={ws.figure ? "stop on has-fig" : "stop on"}>
                  <span className="dot" aria-hidden="true" />
                  <div className="stop-body">
                    <p className="when">{ws.period}</p>
                    <h4>{ws.name}</h4>
                    {ws.metric && (
                      <div className="big">
                        <strong>{ws.metric.value}</strong>
                        <span>{ws.metric.label}</span>
                      </div>
                    )}
                    <p>{ws.description}</p>
                  </div>
                  {ws.figure && <ShiftFigure figure={ws.figure} />}
                </li>
              ))}
            </Track>
          </article>
        ))}
      </section>
    </div>
  );
}
