import { education } from "../data/profile";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  return (
    <section className="section reveal" id="education" aria-labelledby="education-title">
      <SectionHeading index="06" title="Education" id="education-title" />
      <ol className="schools">
        {education.map((school) => (
          <li className="school" key={school.school}>
            <p className="years">
              <time dateTime={school.start}>{school.start}</time>
              {" — "}
              <time dateTime={school.end}>{school.end}</time>
            </p>
            <h3>{school.school}</h3>
            <p>{school.credential}</p>
            {school.place ? <p>{school.place}</p> : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
