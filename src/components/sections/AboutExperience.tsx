import { Words } from "@/components/motion/Words";

export function AboutExperience() {
  return (
    <section id="about-experience" className="flex flex-col gap-4 md:w-3/4 lg:w-full">
      <h2 data-reveal="words" className="font-heading text-heading">
        <Words text="З чим я працювала" />
      </h2>
      <p data-reveal className="text-lead">
        Майже рік я була єдиною дизайнеркою освітнього застосунку Sokrates для польських випускників. Разом із
        замовником і програмістом ми пройшли шлях від першої версії до повного редизайну, і весь дизайн — від
        дослідження ринку до понад 30 готових екранів — був на мені. Цей сайт я теж зібрала сама, на власній
        дизайн-системі.
      </p>
    </section>
  );
}
