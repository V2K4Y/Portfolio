import { project } from "../data/profile";
import { Arrow } from "./Arrow";
import { SectionHeading } from "./SectionHeading";

export function Project() {
  return (
    <section className="section reveal" id="work" aria-labelledby="work-title">
      <SectionHeading index="04" title="Selected project" id="work-title" />
      <article className="specimen">
        <h3 className="project-name">{project.name}</h3>
        <p className="project-meta">
          <time dateTime={project.startIso}>{project.start}</time>
          {" — "}
          {project.end}
        </p>
        <div className="project-layout">
          <div>
            <p className="label" id="stack-label">
              Stack
            </p>
            <ul className="stack" aria-labelledby="stack-label">
              {project.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="project-link">
              <a className="text-link" href={project.href} target="_blank" rel="noreferrer">
                {project.repo}
                <span className="sr-only"> (opens in a new tab)</span>
                <Arrow />
              </a>
            </p>
          </div>
          <ul className="points">
            {project.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </article>
    </section>
  );
}
