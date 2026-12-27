import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

export type WorkCardProps = {
  /** Адреса сторінки роботи. Уся картка є посиланням на неї. */
  href: string;
  /** Обкладинка з теки assets, імпортована в код. */
  cover: StaticImageData;
  /** Текстовий опис обкладинки. За замовчуванням порожній: картинка декоративна. */
  coverAlt?: string;
  /** Мітка категорії над назвою. Великими літерами її робить стиль. */
  category: string;
  /** Назва роботи. */
  title: string;
  /** Короткий опис, одне-два речення. */
  description: string;
  /** `_blank` відкриває роботу в новій вкладці. */
  target?: "_blank";
  /** Звʼязок із цільовою сторінкою. Для `_blank` типово `noopener noreferrer`. */
  rel?: string;
};

/** Картка роботи дизайн-системи. */
export function WorkCard({
  href,
  cover,
  coverAlt = "",
  category,
  title,
  description,
  target,
  rel = target === "_blank" ? "noopener noreferrer" : undefined,
}: WorkCardProps) {
  return (
    <Link
      href={href}
      target={target}
      rel={rel}
      className="group flex h-full w-full flex-col overflow-hidden rounded-card border border-line bg-surface font-body hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <Image
        src={cover}
        alt={coverAlt}
        sizes="(min-width: 1024px) 33vw, 100vw"
        className="aspect-cover w-full bg-canvas object-cover"
      />
      <span className="flex flex-col gap-2 p-6">
        <span className="text-caption uppercase text-ink-muted">{category}</span>
        <span className="flex items-center justify-between gap-4">
          <h3 className="font-heading text-title text-ink group-hover:text-accent">
            {title}
          </h3>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-6 shrink-0 text-accent transition-transform group-hover:translate-x-2 motion-reduce:transition-none"
          >
            <path d="M4 12h16M14 6l6 6-6 6" />
          </svg>
        </span>
        <span className="text-body text-ink-muted">
          {description}
        </span>
      </span>
    </Link>
  );
}
