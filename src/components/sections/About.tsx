import { Words } from "@/components/motion/Words";
import { TextLink } from "@/components/TextLink";

export function About() {
  return (
    // На md одна колонка обмеженої ширини, від lg сітка 12 колонок: 5, порожня, 6.
    <section id="about" className="flex flex-col gap-6 md:w-3/4 lg:grid lg:w-full lg:grid-cols-12 lg:items-start lg:gap-8">
      <h2 data-reveal="words" className="font-heading text-heading lg:col-span-5">
        <Words text="Про мене" />
      </h2>
      <div className="flex flex-col items-start gap-6 lg:col-span-6 lg:col-start-7">
        <p data-reveal className="text-lead">
          Я UI/UX-дизайнерка з Польщі. Проєктую сайти й мобільні застосунки: від дослідження до готових екранів. Люблю
          порядок, тому в моїх макетах кожен елемент має своє місце.
        </p>
        {/* Поле натискання посилання: не менше 24px заввишки. */}
        <div data-reveal className="*:inline-block *:py-2">
          <TextLink href="/about">Більше про мене</TextLink>
        </div>
      </div>
    </section>
  );
}
