import { Button } from "@/components/Button";

export function AboutCta() {
  return (
    <section id="about-cta" className="flex flex-col gap-4">
      <h2 className="font-heading text-heading">Цікаво працювати разом?</h2>
      <p className="text-lead">Напишіть мені про вакансію — відповім упродовж доби в робочі дні.</p>
      {/* До md кнопка на всю ширину, далі обгортка стискається до ширини тексту. */}
      <div className="mt-2 flex flex-col md:self-start">
        {/* Коли з'явиться сторінка «Контакти», кнопка вестиме на /contact. */}
        <Button size="lg" href="/#contacts" fullWidth>
          Написати мені
        </Button>
      </div>
    </section>
  );
}
