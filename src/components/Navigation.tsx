"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FocusEvent } from "react";

const items = [
  { id: "cases", href: "/#cases", label: "Кейси" },
  { id: "about", href: "/#about", label: "Про мене" },
  { id: "contacts", href: "/#contacts", label: "Контакти" },
] as const;

export type NavigationProps = {
  /** Активний пункт меню. Без нього жоден пункт не виділений. */
  active?: (typeof items)[number]["id"];
};

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const link =
  "block rounded-control px-3 py-2 text-label decoration-2 underline-offset-8 " +
  "hover:text-accent hover:underline " + focusRing;

/** Головне меню сайту. */
export function Navigation({ active }: NavigationProps) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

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

  // Фокус пішов з навігації (Tab далі по сторінці): меню не має затуляти вміст.
  function handleBlur(event: FocusEvent<HTMLElement>) {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
      setOpen(false);
    }
  }

  return (
    <nav aria-label="Головне меню" onBlur={handleBlur} className="relative flex justify-end font-body">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen(!open)}
        className={`cursor-pointer rounded-control border border-ink-muted px-4 py-2 text-label text-ink hover:border-accent hover:bg-surface hover:text-accent md:hidden ${focusRing}`}
      >
        Меню
      </button>
      <ul
        id={menuId}
        className={`${open ? "flex" : "hidden"} max-md:absolute max-md:top-full max-md:right-0 max-md:z-10 max-md:mt-2 max-md:w-max max-md:flex-col max-md:rounded-card max-md:border max-md:border-line max-md:bg-surface max-md:p-3 gap-2 md:flex`}
      >
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={item.href}
              aria-current={item.id === active ? "location" : undefined}
              onClick={() => setOpen(false)}
              className={`${link} ${item.id === active ? "text-accent underline" : "text-ink"}`}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
