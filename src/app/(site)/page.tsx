import { About } from "@/components/sections/About";
import { Cases } from "@/components/sections/Cases";
import { ContactForm } from "@/components/sections/ContactForm";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { TextLink } from "@/components/TextLink";

export default function Home() {
  return (
    <main className="flex flex-col gap-8 lg:gap-section">
      <Hero />
      <Cases />
      <Process />
      <About />
      <section id="contacts" className="flex flex-col gap-6">
        <ContactForm title="Шукаєте дизайнерку в команду?" />
        {/* Лише на головній, тому не всередині ContactForm. Колонки ті самі, що у форми. */}
        <div className="md:w-3/4 lg:grid lg:w-full lg:grid-cols-12 lg:gap-8">
          <p className="text-body text-ink-muted lg:col-span-6 lg:col-start-7">
            Інші способи зв&apos;язку — на сторінці „<TextLink href="/contact">Контакти</TextLink>“
          </p>
        </div>
      </section>
    </main>
  );
}
