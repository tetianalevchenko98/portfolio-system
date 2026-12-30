import Markdoc, { type RenderableTreeNode } from "@markdoc/markdoc";
import Image from "next/image";
import React, { type ReactNode } from "react";
import { TextLink } from "@/components/TextLink";

type Children = { children?: ReactNode };

function CaseImage({ src, alt = "", width, height }: { src: string; alt?: string; width?: number; height?: number }) {
  // Без розмірів файл не прочитався: пропускаємо, щоб не ламати сторінку.
  if (!width || !height) return null;
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes="(min-width: 1280px) 843px, (min-width: 1024px) 66vw, 100vw"
      className="h-auto w-full"
    />
  );
}

// Назви збігаються з тими, що задані в src/lib/work.ts. Абзаци, жирний і курсив малюються звичайними тегами.
const components = {
  Image: CaseImage,
  // h1 на сторінці один (назва кейсу), тому в тексті рівні починаються з h2.
  Heading: ({ level, children }: Children & { level: number }) =>
    level <= 2 ? (
      <h2 className="mt-4 font-heading text-title">{children}</h2>
    ) : (
      <h3 className="mt-2 text-lead">{children}</h3>
    ),
  Link: ({ href, children }: Children & { href: string }) => <TextLink href={href}>{children}</TextLink>,
  List: ({ ordered, children }: Children & { ordered?: boolean }) => {
    const List = ordered ? "ol" : "ul";
    return <List className={`flex flex-col gap-2 pl-6 ${ordered ? "list-decimal" : "list-disc"}`}>{children}</List>;
  },
  Quote: ({ children }: Children) => (
    <blockquote className="flex flex-col gap-4 border-l-2 border-accent pl-4 text-lead">{children}</blockquote>
  ),
  Divider: () => <hr className="border-line" />,
  Pre: ({ children }: Children) => (
    <pre className="overflow-x-auto rounded-card border border-line bg-surface p-4">{children}</pre>
  ),
  Table: ({ children }: Children) => (
    <div className="overflow-x-auto">
      <table className="w-full text-left">{children}</table>
    </div>
  ),
  Th: ({ children }: Children) => <th className="border-b border-ink-muted p-2">{children}</th>,
  Td: ({ children }: Children) => <td className="border-b border-line p-2">{children}</td>,
};

/** Текст кейсу: абзаци й картинки в тому порядку, що в адмінці. */
export function CaseContent({ content }: { content: RenderableTreeNode }) {
  return (
    <div className="flex flex-col gap-4 wrap-break-word">
      {Markdoc.renderers.react(content, React, { components })}
    </div>
  );
}
