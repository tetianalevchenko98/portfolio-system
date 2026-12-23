import type { AnchorHTMLAttributes } from "react";

export type TextLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "style"> & {
  /** Адреса посилання. */
  href: string;
};

/** Текстове посилання дизайн-системи. */
export function TextLink({ children, ...props }: TextLinkProps) {
  return (
    <a
      {...props}
      className={
        "font-body text-label text-ink underline underline-offset-4 " +
        "hover:text-accent hover:decoration-2 " +
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      }
    >
      {children}
    </a>
  );
}
