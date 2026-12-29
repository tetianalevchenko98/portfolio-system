import { About } from "@/components/sections/About";
import { Cases } from "@/components/sections/Cases";
import { Contacts } from "@/components/sections/Contacts";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";

export default function Home() {
  return (
    <main className="flex flex-col gap-8 lg:gap-section">
      <Hero />
      <Cases />
      <Process />
      <About />
      <Contacts />
    </main>
  );
}
