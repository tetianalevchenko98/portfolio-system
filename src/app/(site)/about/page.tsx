import type { Metadata } from "next";
import { Motion } from "@/components/motion/Motion";
import { AboutCta } from "@/components/sections/AboutCta";
import { AboutDesk } from "@/components/sections/AboutDesk";
import { AboutExperience } from "@/components/sections/AboutExperience";
import { AboutFacts } from "@/components/sections/AboutFacts";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { AboutPhoto } from "@/components/sections/AboutPhoto";
import { AboutTools } from "@/components/sections/AboutTools";

export const metadata: Metadata = {
  title: "Про мене",
  description:
    "Хто я, з чим працювала і як підходжу до роботи над інтерфейсами.",
};

export default function AboutPage() {
  return (
    <main className="flex flex-col gap-8 lg:gap-section">
      <Motion>
        {/* До lg усе в один стовпчик, далі сітка 12 колонок: фото 5, секції 7. Стіл поза сіткою, щоб липке фото на нього не заїжджало. */}
        <div className="flex flex-col gap-8 lg:grid lg:grid-cols-12 lg:items-start">
          <AboutPhoto />
          <div className="flex flex-col gap-8 lg:col-span-7 lg:gap-section">
            <AboutIntro />
            <AboutExperience />
            <AboutTools />
            <AboutFacts />
            <AboutCta />
          </div>
        </div>
        <AboutDesk />
      </Motion>
    </main>
  );
}
