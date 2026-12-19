import { roles } from "../data/profile";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section className="section reveal" id="experience" aria-labelledby="experience-title">
      <SectionHeading index="03" title="Experience" id="experience-title" />
      <div className="roles">
        {roles.map((role) => (
          <article className="role" key={`${role.company}-${role.startIso}`}>
            <div className="role-when">
              <p>
                <time dateTime={role.startIso}>{role.start}</time>
                {" — "}
                {role.endIso ? <time dateTime={role.endIso}>{role.end}</time> : <span>{role.end}</span>}
              </p>
              <p className="role-where">{role.location}</p>
              {role.metric ? (
                <p className="metric">
                  <strong>{role.metric.value}</strong>
                  <span>{role.metric.label}</span>
                </p>
              ) : null}
            </div>
            <div>
              <h3 className="role-heading">
                <span className="role-company">
                  {role.company}
                  {role.current ? <span className="now">Now</span> : null}
                </span>
                <span className="role-title">{role.title}</span>
              </h3>
              <ul className="points">
                {role.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
