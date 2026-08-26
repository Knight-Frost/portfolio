import { Cinematic } from "@/components/camera/cinematic";
import { SiteHeader } from "@/components/shell/site-header";
import { ProjectNav } from "@/components/shell/project-nav";
import { HomeScene } from "@/components/scenes/home-scene";
import { WorkMap } from "@/components/scenes/work-map";
import { CampScene } from "@/components/scenes/camp-scene";
import { WyncrestScene } from "@/components/scenes/wyncrest-scene";
import { PathfinderScene } from "@/components/scenes/pathfinder-scene";
import { FutureYouScene } from "@/components/scenes/futureyou-scene";
import { ApproachSection } from "@/components/scenes/approach-section";
import { AboutSection } from "@/components/scenes/about-section";
import { ContactScene } from "@/components/scenes/contact-scene";

/**
 * The whole site: one continuous scroll through four systems.
 *
 * Everything here is a server component except the camera wrapper, the four
 * interactive modules, and the two bits of chrome with click handlers. The
 * scenes themselves ship as static HTML and are animated entirely by the
 * single rAF loop inside <Cinematic>.
 */
export default function Page() {
  return (
    <Cinematic motionIntensity={0.9} depth={1} filmGrain>
      <div className="grain" aria-hidden="true" />
      <SiteHeader />
      <ProjectNav />

      <main id="content">
        <HomeScene />
        <WorkMap />
        <CampScene />
        <WyncrestScene />
        <PathfinderScene />
        <FutureYouScene />
        <ApproachSection />
        <AboutSection />
        <ContactScene />
      </main>
    </Cinematic>
  );
}
