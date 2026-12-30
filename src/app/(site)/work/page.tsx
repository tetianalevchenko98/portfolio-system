import type { Metadata } from "next";
import { WorkList } from "@/components/sections/WorkList";
import { getPublishedWork } from "@/lib/work";

export const metadata: Metadata = {
  title: "Роботи",
  description: "Кейси з UI/UX-дизайну: мобільні застосунки й вебсайти.",
};

export default async function WorkPage() {
  const work = await getPublishedWork();

  return (
    <main className="flex flex-col gap-6">
      <h1 className="font-heading text-heading lg:text-display">Роботи</h1>
      {work.length > 0 ? (
        <>
          {/* Заголовок лише для скринрідерів: картки мають h3. */}
          <h2 className="sr-only">Усі кейси</h2>
          <WorkList items={work} />
        </>
      ) : (
        <p className="text-lead text-ink-muted">Кейси скоро зʼявляться.</p>
      )}
    </main>
  );
}
