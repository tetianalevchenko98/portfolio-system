import Image from "next/image";
import coverEcoMealFarm from "@/assets/cover-ecomealfarm.png";
import coverRedesign from "@/assets/cover-sokrates-redesign.png";
import coverSokrates from "@/assets/cover-sokrates.png";
import heroPhoto from "@/assets/hero-photo.png";
import { Button } from "@/components/Button";
import { IconDownload } from "@/components/icons";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Navigation } from "@/components/Navigation";
import { TextLink } from "@/components/TextLink";
import { WorkCard } from "@/components/WorkCard";

// Сторінок кейсів ще немає, тому картки ведуть на секцію кейсів.
const cases = [
  {
    cover: coverSokrates,
    category: "Мобільний застосунок",
    title: "Sokrates",
    description: "Застосунок для підготовки польських випускників до матури: дослідження, user flow, wireframes і UI.",
  },
  {
    cover: coverRedesign,
    category: "Редизайн · Гейміфікація",
    title: "Sokrates Redesign",
    description: "Нова версія на запит замовника: рівні, серії днів, статистика. Протестовано з користувачами.",
  },
  {
    cover: coverEcoMealFarm,
    category: "Вебсервіс",
    title: "EcoMealFarm",
    description: "Сервіс замовлення екопродуктів від локальних фермерів: від аналізу конкурентів до UI.",
  },
];

export default function Home() {
  return (
    <div className="px-8 pb-8">
      <div className="mx-auto flex max-w-page flex-col">
        <header className="flex flex-wrap items-center gap-4 border-b border-line py-6">
          <p className="mr-auto font-heading text-title md:flex-1">Тетяна Левченко</p>
          <Navigation />
          <div className="ml-auto flex items-center justify-end gap-3 md:ml-0 md:flex-1">
            <Button variant="secondary" href="#contacts">
              Написати
            </Button>
            <LanguageSwitcher />
          </div>
        </header>

        <main className="flex flex-col gap-section pt-section">
          <section className="flex flex-col items-center gap-section lg:grid lg:grid-cols-7 lg:gap-8">
            <div className="flex flex-col items-start gap-6 lg:col-span-5">
              <p className="flex flex-wrap items-center gap-3 text-label text-ink-muted">
                <span className="text-caption uppercase text-accent">UI/UX Designer</span>
                <span aria-hidden="true" className="size-1 rounded-control bg-ink-muted" />
                <span>Краків, Польща</span>
                <span aria-hidden="true" className="size-1 rounded-control bg-ink-muted" />
                <span className="flex items-center gap-2">
                  <span aria-hidden="true" className="size-2 rounded-control bg-success" />
                  Відкрита до роботи: full-time
                </span>
              </p>
              <h1 className="font-heading text-heading md:text-display lg:w-11/12">
                Створюю для бізнесу й освітніх проєктів продукти, якими легко користуватися
              </h1>
              <p className="text-lead text-ink-muted lg:w-2/3">
                Проєктую вебсайти, лендінги та мобільні застосунки. Працюю над UX-дослідженнями, прототипуванням і
                UI-дизайном, поєднуючи зручний користувацький досвід, естетику та сучасні AI-технології.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" href="#cases">
                  Переглянути кейси
                </Button>
                <Button size="lg" variant="secondary" href="#contacts" icon={<IconDownload />}>
                  Завантажити CV
                </Button>
              </div>
            </div>
            <Image
              src={heroPhoto}
              alt="Тетяна Левченко"
              sizes="(min-width: 1024px) 343px, (min-width: 768px) 50vw, 100vw"
              preload
              className="aspect-portrait w-full md:w-1/2 lg:col-span-2 lg:w-full"
            />
          </section>

          <section id="cases" className="flex flex-col gap-4">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-heading text-heading">Кейси</h2>
              <TextLink
                href="https://www.behance.net/tetianalevchenko"
                target="_blank"
                rel="noopener noreferrer"
              >
                Усі роботи на Behance →
              </TextLink>
            </div>
            <ul className="grid gap-6 md:grid-cols-3">
              {cases.map((item) => (
                <li key={item.title}>
                  <WorkCard href="/#cases" {...item} />
                </li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </div>
  );
}
