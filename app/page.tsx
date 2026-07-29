import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { DevOpsArchitecture } from "@/components/sections/DevOpsArchitecture";
import { Education } from "@/components/sections/Education";
import { ResumeCTA } from "@/components/sections/ResumeCTA";
import { Contact } from "@/components/sections/Contact";

/**
 * Section order tells the story:
 * data → machine learning → applications → cloud → deployment → observability.
 * The background field in <CinematicBackground /> is keyed to these ids and
 * morphs continuously between them.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <DevOpsArchitecture />
      <Education />
      <ResumeCTA />
      <Contact />
    </>
  );
}
