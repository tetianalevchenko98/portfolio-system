import { TextLink } from "@/components/TextLink";

const strengths = [
  "Починаю з глибокого аналізу конкурентів, щоб продукт вирізнявся, а не повторював ринок.",
  "Тримаю файли в порядку: компоненти, стани, дизайн-система.",
  "Доводжу дизайн до живого сайту. Це портфоліо я зібрала на власній дизайн-системі.",
];

export function About() {
  return (
    // На md одна колонка обмеженої ширини, від lg сітка 12 колонок: 5, порожня, 6.
    <section id="about" className="flex flex-col gap-6 md:w-3/4 lg:grid lg:w-full lg:grid-cols-12 lg:items-start lg:gap-8">
      <div className="flex flex-col gap-4 lg:col-span-5">
        <h2 className="font-heading text-heading">Про мене</h2>
        <p className="font-heading text-title">Беру продукт від порожнього файлу до готових екранів.</p>
      </div>
      <div className="flex flex-col items-start gap-6 lg:col-span-6 lg:col-start-7">
        <p className="text-lead">
          На освітньому застосунку Sokrates я пів року була єдиною дизайнеркою: провела аналіз конкурентів, побудувала
          шлях користувача і спроєктувала понад 30 екранів, а потім повний редизайн з анімаціями. Усі рішення
          узгоджувала напряму із замовником і програмістом. Освіта в менеджменті допомагає мені бачити за інтерфейсом
          цілі бізнесу.
        </p>
        <div className="flex flex-col gap-2">
          <h3 className="text-label">Чим я сильна</h3>
          <ul className="flex list-disc flex-col gap-2 pl-6 text-body marker:text-accent">
            {strengths.map((strength) => (
              <li key={strength}>{strength}</li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-2 text-body text-ink-muted">
          <p>
            <span className="text-ink">Шукаю:</span> full-time у команді · Краків (офіс, гібрид, віддалено) · віддалено
            з усієї Польщі та України
          </p>
          <p>
            <span className="text-ink">Мови:</span> українська, російська, польська, англійська (розмовна)
          </p>
        </div>
        <TextLink href="https://www.behance.net/tetianalevchenko" target="_blank" rel="noopener noreferrer">
          Мої роботи на Behance
        </TextLink>
      </div>
    </section>
  );
}
