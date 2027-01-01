import type { Metadata } from "next";
import { Motion } from "@/components/motion/Motion";
import { RunawayArrows } from "@/components/motion/RunawayArrows";
import { Words } from "@/components/motion/Words";
import { WorkList } from "@/components/sections/WorkList";
import { getWork } from "@/lib/work";

export const metadata: Metadata = {
  title: "Роботи",
  description: "Кейси з UI/UX-дизайну: мобільні застосунки й вебсайти.",
};

export default async function WorkPage() {
  const work = await getWork();

  return (
    <main className="flex flex-col gap-6">
      <Motion>
        <div className="flex items-center gap-6">
          <h1 data-hero="title" className="font-heading text-heading lg:text-display">
            <Words text="Роботи" />
          </h1>
          <RunawayArrows />
        </div>
        {work.length > 0 ? (
          <>
            {/* Заголовок лише для скринрідерів: картки мають h3. */}
            <h2 className="sr-only">Усі кейси</h2>
            <WorkList items={work} />
          </>
        ) : (
          <p data-reveal className="text-lead text-ink-muted">Кейси скоро зʼявляться.</p>
        )}
      </Motion>
    </main>
  );
}
