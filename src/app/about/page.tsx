import { AboutCta } from "@/components/sections/AboutCta";
import { AboutExperience } from "@/components/sections/AboutExperience";
import { AboutFacts } from "@/components/sections/AboutFacts";
import { AboutIntro } from "@/components/sections/AboutIntro";

export default function AboutPage() {
  return (
    <main className="flex flex-col gap-8 lg:gap-section">
      <AboutIntro />
      <AboutExperience />
      <AboutFacts />
      <AboutCta />
    </main>
  );
}
