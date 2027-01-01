import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Motion } from "@/components/motion/Motion";
import { Words } from "@/components/motion/Words";
import { CaseContent } from "@/components/sections/CaseContent";
import { WorkList } from "@/components/sections/WorkList";
import { defaultOgImage } from "@/lib/seo";
import { getPublishedWork, getWork, getWorkCase, workLabel } from "@/lib/work";

// Сторінка чекає на params до показу, а не стрімить вміст у «скелет»: опубліковані кейси й так готові зі збірки.
export const instant = false;

export async function generateStaticParams() {
  const work = await getPublishedWork();
  // З cacheComponents порожній список ламає збірку, тому без кейсів віддаємо заглушку, яка веде на 404.
  if (work.length === 0) return [{ slug: "__none__" }];
  return work.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = await getWorkCase(slug);
  if (!item) notFound();

  return {
    title: item.title,
    description: item.description,
    openGraph: {
      title: item.title,
      description: item.description,
      // Власний openGraph повністю замінює той, що в layout, тому спільну картинку задаємо тут ще раз.
      // Картинку з превʼю (data:-адреса) в метадані не кладемо.
      images: item.ogImage && !item.ogImage.src.startsWith("data:")
        ? [{ url: item.ogImage.src, width: item.ogImage.width, height: item.ogImage.height }]
        : [defaultOgImage],
    },
  };
}

export default async function WorkCasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const item = await getWorkCase(slug);
  if (!item) {
    // У next dev notFound() зі сторінки дає на значку Next.js хибну Issue «measure … negative time stamp»
    // (vercel/next.js#86060), тому там «Сторінку не знайдено» показує лише виклик з generateMetadata.
    // На сайті викликаємо й тут: так адреса віддає статус 404.
    if (process.env.NODE_ENV === "development") return null;
    notFound();
  }

  const others = (await getWork()).filter((other) => other.slug !== slug);

  return (
    <main className="flex flex-col gap-8 lg:gap-section">
      <Motion>
        {/* Від lg кейс стоїть у середніх 8 колонках із 12. */}
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          <article className="flex flex-col gap-6 lg:col-span-8 lg:col-start-3">
            <header className="flex flex-col gap-4">
              <p data-hero="label" className="text-caption uppercase text-accent">{workLabel(item)}</p>
              <h1 data-hero="title" className="font-heading text-heading wrap-break-word lg:text-display">
                <Words text={item.title} />
              </h1>
              <p data-hero="text" className="text-lead text-ink-muted">{item.description}</p>
              {item.tags.length > 0 && (
                <ul data-hero="buttons" aria-label="Теги" className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <li key={tag} className="rounded-control border border-line px-3 py-2 text-caption uppercase text-ink-muted">
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </header>
            {item.cover && (
              <Image
                src={item.cover}
                alt={item.coverAlt}
                sizes="(min-width: 1280px) 843px, (min-width: 1024px) 66vw, 100vw"
                preload
                data-hero="photo"
                data-parallax
                className="h-auto w-full"
              />
            )}
            <CaseContent content={item.content} />
          </article>
        </div>
        {others.length > 0 && (
          <section id="other-work" className="flex flex-col gap-6">
            <h2 data-reveal="words" className="font-heading text-heading">
              <Words text="Інші роботи" />
            </h2>
            <WorkList items={others} />
          </section>
        )}
      </Motion>
    </main>
  );
}
