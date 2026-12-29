import Image from "next/image";
import heroPhoto from "@/assets/hero-photo.png";

export function AboutIntro() {
  return (
    // До lg фото над текстом, далі сітка 12 колонок: фото 5, текст 7.
    <section id="about-intro" className="flex flex-col items-center gap-8 lg:grid lg:grid-cols-12">
      <Image
        src={heroPhoto}
        alt="Портрет Тетяни Левченко, UI/UX-дизайнерки"
        sizes="(min-width: 1280px) 515px, (min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
        preload
        className="aspect-portrait w-full md:w-1/2 lg:col-span-5 lg:w-full"
      />
      <div className="flex flex-col gap-6 lg:col-span-7">
        <p className="text-caption uppercase text-accent">Тетяна Левченко</p>
        <h1 className="font-heading text-heading lg:text-display">
          Порядок в інтерфейсі починається з порядку в роботі
        </h1>
        <p className="text-lead text-ink-muted">
          Я UI/UX-дизайнерка з Польщі. Я завжди була творчою людиною, тож після навчання в GoIT наприкінці 2025 року
          обрала дизайн цифрових продуктів. Мене рухає любов до порядку: людина в інтерфейсі не повинна шукати, куди
          натиснути, тому в моїх макетах кожен елемент має своє місце.
        </p>
      </div>
    </section>
  );
}
