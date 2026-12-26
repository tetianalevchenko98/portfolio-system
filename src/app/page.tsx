import { About } from "@/components/sections/About";
import { Cases } from "@/components/sections/Cases";
import { Contacts } from "@/components/sections/Contacts";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";

export default function Home() {
  return (
    <div className="px-4 pb-8 md:px-8">
      <div className="mx-auto flex max-w-page flex-col gap-8 lg:gap-section">
        <Header />
        <main className="flex flex-col gap-8 lg:gap-section">
          <Hero />
          <Cases />
          <Process />
          <About />
          <Contacts />
        </main>
        <Footer />
      </div>
    </div>
  );
}
