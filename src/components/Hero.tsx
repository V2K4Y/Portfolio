import { motion, useReducedMotion } from "framer-motion";
import { profile } from "../data/profile";
import { Arrow } from "./Arrow";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="section hero" id="top" aria-labelledby="hero-title">
      <p className="section-title">
        <span>01</span>
        Introduction
      </p>
      <h1 className="hero-title" id="hero-title">
        <span className="hero-name">
          <span>Vivek</span>
          <span>Kumar</span>
          <span>Yadav</span>
        </span>
        <span className="hero-role">{profile.role}</span>
      </h1>
      <motion.p
        className="deck"
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        {profile.deck}
      </motion.p>
      <dl className="facts">
        <div>
          <dt>Now</dt>
          <dd>Application Developer, Infobay.ai</dd>
        </div>
        <div>
          <dt>Work</dt>
          <dd>{profile.location}</dd>
        </div>
        <div>
          <dt>Experience</dt>
          <dd>3+ years</dd>
        </div>
      </dl>
      <div className="hero-actions">
        <a className="text-link" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <a className="text-link" href="#work">
          Selected project
          <Arrow />
        </a>
      </div>
    </section>
  );
}
