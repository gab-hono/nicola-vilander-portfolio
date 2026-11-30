import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { HeroSection } from "@/components/HeroSection";
import { PressSection } from "@/components/PressSection";
import { WorksSection } from "@/components/WorksSection";

/** The hero runs edge to edge; every other section sits in the centred 1280px column. */
export default function Home() {
  return (
    <>
      <HeroSection />
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-24 px-5 pt-24 pb-24 text-base leading-relaxed lg:gap-40 lg:px-10 lg:pt-40 lg:text-[17px]">
        <AboutSection />
        <WorksSection />
        <PressSection />
        <ContactSection />
      </div>
    </>
  );
}
