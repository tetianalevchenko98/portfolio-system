import { TidyDesk } from "@/components/motion/TidyDesk";
import { Words } from "@/components/motion/Words";
import { Button } from "@/components/Button";

export function AboutCta() {
  return (
    <section id="about-cta" className="flex flex-col gap-4">
      <h2 data-reveal="words" className="font-heading text-heading">
        <Words text="Цікаво працювати разом?" />
      </h2>
      <p data-reveal className="text-lead">Напишіть мені про вакансію — відповім упродовж доби в робочі дні.</p>
      {/* До md кнопка на всю ширину, далі обгортка стискається до ширини тексту. */}
      <div data-reveal className="mt-2 flex flex-col md:self-start">
        <Button size="lg" href="/contact" fullWidth>
          Написати мені
        </Button>
      </div>
      <div data-reveal className="mt-4">
        <TidyDesk />
      </div>
    </section>
  );
}
