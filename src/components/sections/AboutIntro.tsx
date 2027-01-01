import { Words } from "@/components/motion/Words";

export function AboutIntro() {
  return (
    <section id="about-intro" className="flex flex-col gap-6">
      <p data-hero="label" className="text-caption uppercase text-accent">Тетяна Левченко</p>
      <h1 data-hero="title" className="font-heading text-heading">
        <Words text="Порядок в інтерфейсі починається з порядку в роботі" />
      </h1>
      <p data-hero="text" className="text-lead text-ink-muted">
        Я UI/UX-дизайнерка з Польщі. Я завжди була творчою людиною, тож після навчання в GoIT наприкінці 2025 року
        обрала дизайн цифрових продуктів. Мене рухає любов до порядку: людина в інтерфейсі не повинна шукати, куди
        натиснути, тому в моїх макетах кожен елемент має своє місце.
      </p>
    </section>
  );
}
