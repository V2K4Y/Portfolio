import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Education } from "./components/Education";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { ProgressBar } from "./components/ProgressBar";
import { Project } from "./components/Project";
import { Rail } from "./components/Rail";
import { Skills } from "./components/Skills";
import { SkipLink } from "./components/SkipLink";

export default function App() {
  return (
    <>
      <SkipLink />
      <ProgressBar />
      <div className="shell">
        <Rail />
        <main id="content" tabIndex={-1}>
          <Hero />
          <About />
          <Experience />
          <Project />
          <Skills />
          <Education />
          <Contact />
          <Footer />
        </main>
      </div>
    </>
  );
}
