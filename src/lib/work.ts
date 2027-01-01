import { readFile } from "node:fs/promises";
import path from "node:path";
import Markdoc, { type Config, type RenderableTreeNode } from "@markdoc/markdoc";
import { createReader } from "@keystatic/core/reader";
import { createGitHubReader } from "@keystatic/core/reader/github";
import { cacheLife } from "next/cache";
import { draftMode } from "next/headers";
import type { StaticImageData } from "next/image";
import { cache } from "react";
import sharp from "sharp";
import config from "../../keystatic.config";
import { getPreviewAccess, previewRepo, readRepoFile } from "./preview";

/**
 * Кейси з Keystatic для сайту. Чернетки відсіюються тут і далі нікуди не потрапляють.
 * Виняток — режим превʼю: тоді всі кейси, з чернетками, читаються наново з GitHub (локально — з диска).
 */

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

const imageTypes: Record<string, string> = {
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

// Справжні розміри картинки: їх потребує next/image, щоб нічого не обрізати.
// З токеном (превʼю) картинка береться з GitHub. Якщо в деплої такої ще немає, вона вставляється прямо
// в сторінку як data:-адреса — її next/image віддає без обробки.
async function readImage(src: string | null, token: string | null = null): Promise<StaticImageData | null> {
  if (!src || !src.startsWith("/images/")) return null;
  try {
    const name = decodeURI(src);
    const file = path.join(process.cwd(), "public", name);
    let address = src;
    let data: Buffer | string = file;

    if (token) {
      const fresh = await readRepoFile(`public${name}`, token);
      if (!fresh) throw new Error("Немає в репозиторії");
      const deployed = await readFile(file).catch(() => null);
      if (!deployed?.equals(fresh)) {
        address = `data:${imageTypes[path.extname(name).toLowerCase()]};base64,${fresh.toString("base64")}`;
      }
      data = fresh;
    }

    const { autoOrient } = await sharp(data).metadata();
    return { src: address, width: autoOrient.width, height: autoOrient.height };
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
  item: { ...nodes.item, render: "Item" },
  blockquote: { ...nodes.blockquote, render: "Quote" },
  hr: { ...nodes.hr, render: "Divider" },
  fence: { ...nodes.fence, render: "Pre" },
  table: { ...nodes.table, render: "Table" },
  th: { ...nodes.th, render: "Th" },
  td: { ...nodes.td, render: "Td" },
} satisfies Config["nodes"];

type Entry = Awaited<ReturnType<typeof reader.collections.work.all>>[number]["entry"];

async function toSummary(slug: string, entry: Entry, token: string | null = null): Promise<WorkSummary> {
  return {
    slug,
    title: entry.title,
    role: entry.role,
    year: entry.year,
    tags: entry.tags.filter(Boolean),
    description: entry.description,
    cover: await readImage(entry.cover, token),
    coverAlt: entry.coverAlt,
    ogImage: await readImage(entry.ogImage, token),
  };
}

async function toContent(entry: Entry, token: string | null = null): Promise<RenderableTreeNode> {
  const { node } = typeof entry.content === "function" ? await entry.content() : entry.content;

  // Розміри картинок з тексту дописуємо в атрибути вузлів до перетворення.
  const images = [...node.walk()].filter((child) => child.type === "image");
  await Promise.all(
    images.map(async (image) => {
      const size = await readImage(image.attributes.src, token);
      image.attributes.src = size?.src ?? image.attributes.src;
      image.attributes.width = size?.width;
      image.attributes.height = size?.height;
    }),
  );

  const tree = Markdoc.transform(node, { nodes: markdocNodes });

  // Кеш приймає лише прості обʼєкти, а не екземпляри класу Tag.
  return JSON.parse(JSON.stringify(tree));
}

const byOrder = (a: { slug: string; entry: Entry }, b: { slug: string; entry: Entry }) =>
  a.entry.order - b.entry.order || a.slug.localeCompare(b.slug);

/** Опубліковані кейси за полем «Order». Без чернеток навіть у превʼю: для `generateStaticParams`. */
export async function getPublishedWork(): Promise<WorkSummary[]> {
  "use cache";
  cacheWork();

  const all = await reader.collections.work.all();
  const published = all.filter(({ entry }) => !entry.draft).sort(byOrder);

  return Promise.all(published.map(({ slug, entry }) => toSummary(slug, entry)));
}

async function getPublishedCase(slug: string): Promise<WorkCase | null> {
  "use cache";
  cacheWork();

  const summary = (await getPublishedWork()).find((item) => item.slug === slug);
  if (!summary) return null;

  const entry = await reader.collections.work.readOrThrow(slug);
  return { ...summary, content: await toContent(entry) };
}

// Джерело для превʼю, одне на запит. `null` — звичайний режим (або вхід застарів): тоді лише опубліковане.
const getPreviewSource = cache(async () => {
  if (!(await draftMode()).isEnabled) return null;

  const access = await getPreviewAccess();
  if (!access) return null;

  const { token } = access;
  const source = previewRepo && token ? createGitHubReader(config, { repo: previewRepo, token }) : reader;
  const all = await source.collections.work.all();

  return { token, all: all.sort(byOrder) };
});

/** Кейси для списків: опубліковані, а в режимі превʼю всі. */
export async function getWork(): Promise<WorkSummary[]> {
  const preview = await getPreviewSource();
  if (!preview) return getPublishedWork();

  return Promise.all(preview.all.map(({ slug, entry }) => toSummary(slug, entry, preview.token)));
}

/** Один кейс із текстом. `null`, якщо такого немає або це чернетка поза режимом превʼю. */
export async function getWorkCase(slug: string): Promise<WorkCase | null> {
  const preview = await getPreviewSource();
  if (!preview) return getPublishedCase(slug);

  const found = preview.all.find((item) => item.slug === slug);
  if (!found) return null;

  const summary = await toSummary(slug, found.entry, preview.token);
  return { ...summary, content: await toContent(found.entry, preview.token) };
}

/** Мітка «роль · рік» для картки й сторінки кейсу. */
export function workLabel({ role, year }: Pick<WorkSummary, "role" | "year">) {
  return [role, year].filter(Boolean).join(" · ");
}
