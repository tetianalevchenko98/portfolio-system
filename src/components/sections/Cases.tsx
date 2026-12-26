import coverEcoMealFarm from "@/assets/cover-ecomealfarm.png";
import coverRedesign from "@/assets/cover-sokrates-redesign.png";
import coverSokrates from "@/assets/cover-sokrates.png";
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

export function Cases() {
  return (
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
  );
}
