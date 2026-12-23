"use client";

import { useEffect, useId, useRef, useState, type FocusEvent } from "react";
import iconChevronDown from "../assets/icon-chevron-down.svg";

const languages = [
  { code: "UA", available: true },
  { code: "PL", available: false },
  { code: "EN", available: false },
] as const;

export type LanguageSwitcherProps = {
  /** Чи відкритий список при першому показі. Потрібно для перегляду стану в Storybook. */
  defaultOpen?: boolean;
};

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const item = `flex w-full justify-center rounded-control px-4 py-2 text-label ${focusRing}`;

/** Перемикач мови сайту. */
export function LanguageSwitcher({ defaultOpen = false }: LanguageSwitcherProps) {
  const [open, setOpen] = useState(defaultOpen);
  const listId = useId();
  const hintId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    }

    // Safari не фокусує кнопки кліком, тому клік поза перемикачем ловимо окремо.
    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  // Фокус пішов з перемикача (Tab далі по сторінці): список не має затуляти вміст.
  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
      setOpen(false);
    }
  }

  return (
    <div ref={rootRef} onBlur={handleBlur} className="relative inline-flex font-body">
      <button
        ref={buttonRef}
        type="button"
        aria-label="Мова сайту: UA"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen(!open)}
        className={`flex cursor-pointer items-center gap-2 rounded-control px-3 py-2 text-label hover:bg-surface hover:text-accent ${
          open ? "bg-surface text-accent" : "text-ink"
        } ${focusRing}`}
      >
        UA
        <span
          aria-hidden="true"
          className={`size-3 shrink-0 bg-current mask-contain mask-center mask-no-repeat ${open ? "rotate-180" : ""}`}
          style={{ maskImage: `url("${iconChevronDown.src}")` }}
        />
      </button>
      <div
        id={listId}
        className={`${open ? "flex" : "hidden"} absolute top-full right-0 z-10 mt-2 w-max flex-col gap-2 rounded-card border border-line bg-surface p-3`}
      >
        <ul className="flex flex-col gap-2">
          {languages.map(({ code, available }) => (
            <li key={code}>
              {available ? (
                <button
                  type="button"
                  aria-current="true"
                  onClick={() => {
                    setOpen(false);
                    buttonRef.current?.focus();
                  }}
                  className={`${item} cursor-pointer bg-canvas text-accent hover:underline`}
                >
                  {code}
                </button>
              ) : (
                <button
                  type="button"
                  aria-disabled="true"
                  aria-describedby={hintId}
                  className={`${item} cursor-not-allowed text-ink-muted`}
                >
                  {code}
                </button>
              )}
            </li>
          ))}
        </ul>
        <p id={hintId} className="px-3 text-body text-ink-muted">
          Переклад незабаром
        </p>
      </div>
    </div>
  );
}
