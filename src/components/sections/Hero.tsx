import Image from "next/image";
import heroPhoto from "@/assets/hero-photo.png";
import { PawHover } from "@/components/motion/PawHover";
import { Words } from "@/components/motion/Words";
import { Button } from "@/components/Button";

export function Hero() {
  return (
    <section id="hero" className="flex flex-col items-center gap-8 lg:grid lg:grid-cols-7">
      <div className="flex flex-col items-start gap-6 lg:col-span-5">
        <p data-hero="label" className="flex flex-wrap items-center gap-3 text-label text-ink-muted">
          <span className="text-caption uppercase text-accent">UI/UX Designer</span>
          <span aria-hidden="true" className="size-1 rounded-control bg-ink-muted" />
          <span>Краків, Польща</span>
          {/* До md статус доступності в окремому рядку, тому крапки перед ним немає. */}
          <span aria-hidden="true" className="hidden size-1 rounded-control bg-ink-muted md:block" />
          <span className="flex w-full items-center gap-2 md:w-auto">
            <span aria-hidden="true" className="size-2 rounded-control bg-success" />
            Відкрита до роботи: full-time
          </span>
        </p>
        <h1 data-hero="title" className="font-heading text-heading lg:text-display lg:w-11/12">
        <Words text="Створюю для бізнесу продукти, якими легко користуватися" />
      </h1>
        <p data-hero="text" className="text-lead text-ink-muted lg:w-2/3">
          Проєктую вебсайти, лендінги та мобільні застосунки. Працюю над UX-дослідженнями, прототипуванням і
          UI-дизайном, поєднуючи зручний користувацький досвід, естетику та сучасні AI-технології.
        </p>
        {/* До md кнопки на всю ширину одна під одною, далі в ряд за шириною тексту. */}
        <div data-hero="buttons" className="flex w-full flex-col gap-4 md:w-auto md:flex-row md:flex-wrap">
          <PawHover>
            <Button size="lg" href="#contacts">
              Запросити на співбесіду
            </Button>
          </PawHover>
          <Button size="lg" variant="secondary" href="#cases">
            Переглянути кейси
          </Button>
        </div>
      </div>
      <Image
        src={heroPhoto}
        alt="Тетяна Левченко"
        sizes="(min-width: 1024px) 343px, (min-width: 768px) 50vw, 100vw"
        preload
        data-hero="photo"
        data-parallax
        className="aspect-portrait w-full md:w-1/2 lg:col-span-2 lg:w-full"
      />
    </section>
  );
}
