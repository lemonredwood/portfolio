import { profile } from "@/content/profile";
import type { Project } from "@/content/types";
import CountUp from "./count-up";
import ProjectVisual from "./project-visual";
import { externalProps, lineStyle } from "./lines";
import Reveal from "./reveal";

/** The project's line name, plus its context on featured rows. */
function kicker(project: Project) {
  const line = profile.lines[project.line];
  return project.context ? `${line} · ${project.context}` : line;
}

/** Live and source links, or the "Repo soon" note when there are none yet. */
function ProjectLinks({ project, className }: { project: Project; className: string }) {
  const links = [project.live, project.repo].filter((link) => link !== undefined);
  if (links.length === 0) {
    return project.note ? <span className="soon">{project.note}</span> : null;
  }
  return (
    <span className={className}>
      {links.map((link) => (
        <a key={link.href} href={link.href} {...externalProps(link.href)}>
          {link.label} <i aria-hidden="true">↗</i>
        </a>
      ))}
    </span>
  );
}

/**
 * Selected work. Featured projects are rows, each with its line's colour as a
 * badge, a headline metric that counts up over a small chart, and its links;
 * the rest follow as short cards.
 */
export default function Work() {
  const featured = profile.projects.filter((project) => project.featured);
  const others = profile.projects.filter((project) => !project.featured);

  return (
    <section className="wrap work" id="work" aria-labelledby="work-title">
      <h2 className="title" id="work-title">
        Selected work
      </h2>
      <ol className="rows">
        {featured.map((project) => (
          <Reveal as="li" key={project.name} className="row" style={lineStyle(project.line)}>
            <span className="badge" aria-hidden="true" />
            <div>
              <p className="ln-name">{kicker(project)}</p>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <p className="m">{project.stack.join(" · ")}</p>
            </div>
            <div className="fig">
              {project.metric && (
                <>
                  <CountUp value={project.metric.value} />
                  <span>{project.metric.label}</span>
                </>
              )}
              {project.visual && <ProjectVisual visual={project.visual} />}
            </div>
            <ProjectLinks project={project} className="go" />
          </Reveal>
        ))}
      </ol>

      <div className="more">
        {others.map((project, index) => (
          <Reveal key={project.name} delayMs={index * 80} style={lineStyle(project.line)}>
            <p className="ln-name">{kicker(project)}</p>
            <h3>{project.name}</h3>
            <p>{project.summary}</p>
            <p className="m">{project.stack.join(" · ")}</p>
            <ProjectLinks project={project} className="more-links" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
