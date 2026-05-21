import { Nav } from "@/components/nav";
import { Identity } from "@/components/identity";
import { Summary } from "@/components/summary";
import { Focus } from "@/components/focus";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { Experience } from "@/components/experience";
import { Education } from "@/components/education";
import { Writing } from "@/components/writing";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-bg"
      >
        Skip to work
      </a>
      <Nav />
      <main>
        <Identity />
        <Summary />
        <Focus />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
