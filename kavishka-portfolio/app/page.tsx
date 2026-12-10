import { Articles } from "@/components/articles";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { Services } from "@/components/services";
import { Experience } from "@/components/experience";
import { Certifications } from "@/components/certifications";
import { Contact } from "@/components/contact";
import { ResearchSection } from "@/components/research";
export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <ResearchSection />
      <Services />
      <Certifications />
      <Articles />
      <Contact />
    </main>
  );
}
