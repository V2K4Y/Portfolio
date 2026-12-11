import { skillGroups } from "../data/profile";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section className="section reveal" id="skills" aria-labelledby="skills-title">
      <SectionHeading index="05" title="Skills" id="skills-title" />
      <div className="skill-grid">
        {skillGroups.map((group) => {
          const headingId = `skill-${group.label.toLowerCase().replace(/[^a-z]+/g, "-")}`;
          return (
            <section className="skill-group" key={group.label} aria-labelledby={headingId}>
              <h3 id={headingId}>{group.label}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </section>
  );
}
