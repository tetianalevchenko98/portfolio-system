import { Words } from "@/components/motion/Words";

const steps = [
  {
    title: "Аналізую ринок",
    description: "Розбираю конкурентів, щоб знайти, чим продукт може вирізнятися.",
  },
  {
    title: "Будую шлях користувача",
    description: "Прибираю зайві кроки, щоб навігація була простою і звичною.",
  },
  {
    title: "Проєктую екрани",
    description: "Від wireframes до готового UI, з усіма станами і без загублених деталей.",
  },
  {
    title: "Узгоджую з командою",
    description: "Обговорюю рішення із замовником і розробником, щоб дизайн втілили без втрат.",
  },
];

export function Process() {
  return (
    <section id="process" className="flex flex-col gap-6">
      <h2 data-reveal="words" className="font-heading text-heading">
        <Words text="Як я працюю" />
      </h2>
      {/* Кроки не є посиланнями, тому це не WorkCard і станів hover та focus не мають. */}
      <ol className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {steps.map((step, index) => (
          <li key={step.title} data-reveal className="flex flex-col gap-2 rounded-card border border-line bg-surface p-6">
            <span className="text-caption uppercase text-accent">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="font-heading text-title">{step.title}</h3>
            <p className="text-body text-ink-muted">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
