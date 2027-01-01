import Markdoc, { type RenderableTreeNode } from "@markdoc/markdoc";
import Image from "next/image";
import React, { type ReactNode } from "react";
import { Words } from "@/components/motion/Words";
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
      data-reveal="photo"
      data-parallax
    />
  );
}

// Текст заголовка ділиться на слова; вкладена розмітка (посилання, жирний) лишається одним словом.
function splitWords(children: ReactNode) {
  return React.Children.map(children, (child) =>
    typeof child === "string" ? <Words text={child} /> : <span data-word className="inline-block">{child}</span>,
  );
}

// Назви збігаються з тими, що задані в src/lib/work.ts. Абзаци, жирний і курсив малюються звичайними тегами.
const components = {
  Image: CaseImage,
  // h1 на сторінці один (назва кейсу), тому в тексті рівні починаються з h2.
  Heading: ({ level, children }: Children & { level: number }) =>
    level <= 2 ? (
      <h2 data-reveal="words" className="mt-4 font-heading text-title">{splitWords(children)}</h2>
    ) : (
      <h3 data-reveal="words" className="mt-2 text-lead">{splitWords(children)}</h3>
    ),
  Item: ({ children }: Children) => <li data-reveal>{children}</li>,
  Link: ({ href, children }: Children & { href: string }) => <TextLink href={href}>{children}</TextLink>,
  List: ({ ordered, children }: Children & { ordered?: boolean }) => {
    const List = ordered ? "ol" : "ul";
    return <List data-own className={`flex flex-col gap-2 pl-6 ${ordered ? "list-decimal" : "list-disc"}`}>{children}</List>;
  },
  Quote: ({ children }: Children) => (
    <blockquote className="flex flex-col gap-4 border-l-2 border-accent pl-4 text-lead">{children}</blockquote>
  ),
  Divider: () => <hr data-reveal="line" className="border-line" />,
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
    <div data-reveal-children className="flex flex-col gap-4 wrap-break-word">
      {Markdoc.renderers.react(content, React, { components })}
    </div>
  );
}
