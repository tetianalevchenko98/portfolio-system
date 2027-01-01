import { Words } from "@/components/motion/Words";
import { WorkList } from "@/components/sections/WorkList";
import { TextLink } from "@/components/TextLink";
import { getWork } from "@/lib/work";

export async function Cases() {
  const work = await getWork();

  return (
    <section id="cases" className="flex flex-col gap-6">
      {/* До lg посилання під заголовком, далі праворуч від нього. */}
      <div className="flex flex-col items-start gap-2 lg:flex-row lg:items-end lg:justify-between lg:gap-4">
        <h2 data-reveal="words" className="font-heading text-heading">
        <Words text="Кейси" />
      </h2>
        {/* Поле натискання посилання: не менше 24px заввишки. */}
        <div data-reveal className="*:inline-block *:py-2">
          <TextLink
            href="https://www.behance.net/tetianalevchenko"
            target="_blank"
            rel="noopener noreferrer"
          >
            Усі роботи на Behance →
          </TextLink>
        </div>
      </div>
      <WorkList items={work} />
      <p data-reveal className="*:inline-block *:py-2">
        <TextLink href="/work">Усі роботи</TextLink>
      </p>
    </section>
  );
}
