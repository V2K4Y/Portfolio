import { pillars, profile } from "../data/profile";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section className="section reveal" id="about" aria-labelledby="about-title">
      <SectionHeading index="02" title="About" id="about-title" />
      <p className="lede">{profile.summary}</p>
      <ul className="pillars">
        {pillars.map((pillar) => (
          <li key={pillar.title}>
            <h3>{pillar.title}</h3>
            <p>{pillar.copy}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
