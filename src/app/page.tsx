import Hero from "@/components/sections/hero";
import Projects from "@/components/sections/projects";
import Skills from "@/components/sections/skills";
import Contact from "@/components/sections/contact";
import AmbientLights from "@/components/ui/ambient-lights";
import SectionDivider from "@/components/ui/section-divider";

export default function Home() {
  return (
    <main>
      <AmbientLights />
      <Hero />
      <SectionDivider />
      <Projects />
      <SectionDivider />
      <Skills />
      <SectionDivider />
      <Contact />
    </main>
  );
}
