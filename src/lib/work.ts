import path from "node:path";
import Markdoc, { type Config, type RenderableTreeNode } from "@markdoc/markdoc";
import { createReader } from "@keystatic/core/reader";
import { cacheLife } from "next/cache";
import type { StaticImageData } from "next/image";
import sharp from "sharp";
import config from "../../keystatic.config";

/** Кейси з Keystatic для сайту. Чернетки відсіюються тут і далі нікуди не потрапляють. */

const reader = createReader(process.cwd(), config);

export type WorkSummary = {
  slug: string;
  title: string;
  role: string;
  year: number | null;
  tags: string[];
  description: string;
  cover: StaticImageData | null;
  coverAlt: string;
  ogImage: StaticImageData | null;
};

export type WorkCase = WorkSummary & { content: RenderableTreeNode };

// На сайті вміст змінюється лише з новим деплоєм. У dev правки з адмінки видно після оновлення сторінки.
function cacheWork() {
  if (process.env.NODE_ENV === "development") cacheLife({ stale: 300, revalidate: 1, expire: 3600 });
  else cacheLife("max");
}

// Справжні розміри з файлу в public: їх потребує next/image, щоб нічого не обрізати.
async function readImage(src: string | null): Promise<StaticImageData | null> {
  if (!src || !src.startsWith("/images/")) return null;
  try {
    const file = path.join(process.cwd(), "public", decodeURI(src));
    const { autoOrient } = await sharp(file).metadata();
    return { src, width: autoOrient.width, height: autoOrient.height };
  } catch {
    console.warn(`Не вдалося прочитати картинку кейсу: ${src}`);
    return null;
  }
}

// Вузли Markdoc, які на сторінці малюють компоненти з CaseContent (назви з великої літери).
const { nodes } = Markdoc;
const markdocNodes = {
  // Без власної обгортки <article>: її дає сторінка.
  document: { ...nodes.document, render: undefined },
  heading: {
    ...nodes.heading,
    transform(node, config) {
      return new Markdoc.Tag("Heading", { level: node.attributes.level }, node.transformChildren(config));
    },
  },
  image: {
    ...nodes.image,
    render: "Image",
    attributes: { ...nodes.image.attributes, width: { type: Number }, height: { type: Number } },
  },
  link: { ...nodes.link, render: "Link" },
  list: {
    ...nodes.list,
    transform(node, config) {
      return new Markdoc.Tag("List", { ordered: node.attributes.ordered }, node.transformChildren(config));
    },
  },
  blockquote: { ...nodes.blockquote, render: "Quote" },
  hr: { ...nodes.hr, render: "Divider" },
  fence: { ...nodes.fence, render: "Pre" },
  table: { ...nodes.table, render: "Table" },
  th: { ...nodes.th, render: "Th" },
  td: { ...nodes.td, render: "Td" },
} satisfies Config["nodes"];

/** Опубліковані кейси за полем «Order». */
export async function getPublishedWork(): Promise<WorkSummary[]> {
  "use cache";
  cacheWork();

  const all = await reader.collections.work.all();
  const published = all
    .filter(({ entry }) => !entry.draft)
    .sort((a, b) => a.entry.order - b.entry.order || a.slug.localeCompare(b.slug));

  return Promise.all(
    published.map(async ({ slug, entry }) => ({
      slug,
      title: entry.title,
      role: entry.role,
      year: entry.year,
      tags: entry.tags.filter(Boolean),
      description: entry.description,
      cover: await readImage(entry.cover),
      coverAlt: entry.coverAlt,
      ogImage: await readImage(entry.ogImage),
    })),
  );
}

/** Один опублікований кейс із текстом. `null`, якщо такого немає або це чернетка. */
export async function getWorkCase(slug: string): Promise<WorkCase | null> {
  "use cache";
  cacheWork();

  const summary = (await getPublishedWork()).find((item) => item.slug === slug);
  if (!summary) return null;

  const entry = await reader.collections.work.readOrThrow(slug);
  const { node } = await entry.content();

  // Розміри картинок з тексту дописуємо в атрибути вузлів до перетворення.
  const images = [...node.walk()].filter((child) => child.type === "image");
  await Promise.all(
    images.map(async (image) => {
      const size = await readImage(image.attributes.src);
      image.attributes.width = size?.width;
      image.attributes.height = size?.height;
    }),
  );

  const tree = Markdoc.transform(node, { nodes: markdocNodes });

  // Кеш приймає лише прості обʼєкти, а не екземпляри класу Tag.
  return { ...summary, content: JSON.parse(JSON.stringify(tree)) };
}

/** Мітка «роль · рік» для картки й сторінки кейсу. */
export function workLabel({ role, year }: Pick<WorkSummary, "role" | "year">) {
  return [role, year].filter(Boolean).join(" · ");
}
