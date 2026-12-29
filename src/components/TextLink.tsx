import Link from "next/link";
import type { AnchorHTMLAttributes } from "react";

export type TextLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "style"> & {
  /** Адреса посилання. */
  href: string;
};

/** Текстове посилання дизайн-системи. Внутрішні адреси (`/...`) переходять через `Link` з Next.js. */
export function TextLink({ children, href, ...props }: TextLinkProps) {
  // Якорі, пошта й зовнішні сайти — звичайний <a>: так фокус переходить у поле за #id.
  const Component = href.startsWith("/") ? Link : "a";

  return (
    <Component
      {...props}
      href={href}
      className={
        "font-body text-label text-ink underline underline-offset-4 " +
        "hover:text-accent hover:decoration-2 " +
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      }
    >
      {children}
    </Component>
  );
}
