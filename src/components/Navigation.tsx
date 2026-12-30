"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type FocusEvent, type ReactNode } from "react";
import { Button } from "./Button";
import { IconClose, IconMenu } from "./icons";

const items = [
  { href: "/work", label: "Роботи" },
  { href: "/about", label: "Про мене" },
  { href: "/contact", label: "Контакти" },
];

const telegram = {
  href: "https://t.me/tetiana_levchenko1",
  target: "_blank",
  rel: "noopener noreferrer",
};

export type NavigationProps = {
  /** Що стоїть праворуч від кнопки «Написати», а нижче `lg` перед кнопкою «Меню»: перемикач мови. */
  children?: ReactNode;
  /** Чи відкрите меню при першому показі. Потрібно для перегляду стану в Storybook. */
  defaultOpen?: boolean;
};

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const link =
  "block rounded-control px-3 py-2 text-label decoration-2 underline-offset-8 max-lg:py-3 " +
  "hover:text-accent hover:underline " + focusRing;

const writeLabel = (
  <>
    Написати<span className="sr-only"> (відкривається в Telegram)</span>
  </>
);

/** Головна навігація сайту: імʼя-посилання, меню та кнопка «Написати». */
export function Navigation({ children, defaultOpen = false }: NavigationProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(defaultOpen);
  const [openPathname, setOpenPathname] = useState(pathname);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Адреса змінилася (зокрема кнопкою «Назад»): меню закривається.
  if (pathname !== openPathname) {
    setOpenPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  // Фокус пішов з меню (Tab далі по сторінці): меню не має затуляти вміст.
  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
      setOpen(false);
    }
  }

  const isHome = pathname === "/";

  return (
    <nav aria-label="Головне меню" className="flex w-full items-center gap-2 font-body md:gap-3">
      {/* На вузькому екрані імʼя може перейти на два рядки, щоб UA і «Меню» лишилися в тому самому ряду. */}
      <div className="mr-auto flex min-w-0 lg:flex-1">
        <Link
          href="/"
          aria-current={isHome ? "page" : undefined}
          onClick={() => setOpen(false)}
          className={`rounded-control font-heading text-title decoration-2 underline-offset-8 hover:text-accent ${
            isHome ? "text-accent underline" : "text-ink"
          } ${focusRing}`}
        >
          Тетяна Левченко
        </Link>
      </div>
      {/* Нижче lg «Меню» стоїть праворуч від UA. У коді порядок лишається як на широкому екрані. */}
      <div onBlur={handleBlur} className="relative order-last flex lg:order-none">
        <button
          ref={buttonRef}
          type="button"
          aria-label="Меню"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen(!open)}
          className={`group cursor-pointer rounded-control border border-ink-muted p-4 text-ink hover:border-accent hover:bg-surface hover:text-accent lg:hidden ${focusRing}`}
        >
          <IconMenu className="size-4 shrink-0 group-aria-expanded:hidden" />
          <IconClose className="hidden size-4 shrink-0 group-aria-expanded:block" />
        </button>
        <ul
          id={menuId}
          className={`${open ? "flex" : "hidden"} gap-2 max-lg:absolute max-lg:top-full max-lg:right-0 max-lg:z-10 max-lg:mt-2 max-lg:w-max max-lg:flex-col max-lg:rounded-card max-lg:border max-lg:border-line max-lg:bg-surface max-lg:p-3 lg:flex`}
        >
          {items.map((item) => {
            // Сторінка кейсу лежить у розділі «Роботи», тому пункт активний і на ній.
            const current =
              item.href === pathname ? "page" : pathname.startsWith(`${item.href}/`) ? "true" : undefined;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current}
                  onClick={() => setOpen(false)}
                  className={`${link} ${current ? "text-accent underline" : "text-ink"}`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          {/* Від lg кнопка «Написати» стоїть у ряду поруч із перемикачем мови. */}
          <li className="flex flex-col lg:hidden">
            {/* Розмір lg: поле натискання не менше 44px. */}
            <Button variant="secondary" size="lg" {...telegram} onClick={() => setOpen(false)}>
              {writeLabel}
            </Button>
          </li>
        </ul>
      </div>
      <div className="flex items-center justify-end gap-3 lg:flex-1">
        <div className="hidden lg:flex">
          <Button variant="secondary" {...telegram}>
            {writeLabel}
          </Button>
        </div>
        {children}
      </div>
    </nav>
  );
}
