import { WorkCard } from "@/components/WorkCard";
import { workLabel, type WorkSummary } from "@/lib/work";

/** Сітка карток кейсів: для головної, /work і «Інших робіт». */
export function WorkList({ items }: { items: WorkSummary[] }) {
  return (
    <ul className="grid gap-6 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.slug} data-reveal="card">
          <WorkCard
            href={`/work/${item.slug}`}
            cover={item.cover ?? undefined}
            coverAlt={item.coverAlt}
            category={workLabel(item)}
            title={item.title}
            tags={item.tags}
            description={item.description}
          />
        </li>
      ))}
    </ul>
  );
}
