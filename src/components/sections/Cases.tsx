import coverEcoMealFarm from "@/assets/cover-ecomealfarm.png";
import coverRedesign from "@/assets/cover-sokrates-redesign.png";
import coverSokrates from "@/assets/cover-sokrates.png";
import { TextLink } from "@/components/TextLink";
import { WorkCard } from "@/components/WorkCard";

// Redesign веде на профіль Behance, поки немає окремого кейсу.
const cases = [
  {
    cover: coverSokrates,
    category: "Мобільний застосунок",
    title: "Sokrates",
    href: "https://www.behance.net/gallery/241516621/Education-App",
    description: "Застосунок для підготовки польських випускників до матури: дослідження, user flow, wireframes і UI.",
  },
  {
    cover: coverRedesign,
    category: "Редизайн · Гейміфікація",
    title: "Sokrates Redesign",
    href: "https://www.behance.net/tetianalevchenko",
    description: "Нова версія на запит замовника: рівні, серії днів, статистика. Протестовано з користувачами.",
  },
  {
    cover: coverEcoMealFarm,
    category: "Вебсервіс",
    title: "EcoMealFarm",
    href: "https://www.behance.net/gallery/241533061/UXUI-Service-Design",
    description: "Сервіс замовлення екопродуктів від локальних фермерів: від аналізу конкурентів до UI.",
  },
];

export function Cases() {
  return (
    <section id="cases" className="flex flex-col gap-6">
      {/* До lg посилання під заголовком, далі праворуч від нього. */}
      <div className="flex flex-col items-start gap-2 lg:flex-row lg:items-end lg:justify-between lg:gap-4">
        <h2 className="font-heading text-heading">Кейси</h2>
        {/* Поле натискання посилання: не менше 24px заввишки. */}
        <div className="*:inline-block *:py-2">
          <TextLink
            href="https://www.behance.net/tetianalevchenko"
            target="_blank"
            rel="noopener noreferrer"
          >
            Усі роботи на Behance →
          </TextLink>
        </div>
      </div>
      <ul className="grid gap-6 lg:grid-cols-3">
        {cases.map((item) => (
          <li key={item.title}>
            <WorkCard {...item} target="_blank" />
          </li>
        ))}
      </ul>
    </section>
  );
}
