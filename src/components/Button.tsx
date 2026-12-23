"use client";

import { useId, type ButtonHTMLAttributes, type MouseEvent } from "react";

export type ButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "disabled" | "className" | "style"
> & {
  /** Вигляд: `primary` для головної дії, `secondary` для другорядної. */
  variant?: "primary" | "secondary";
  /** Розмір: `md` звичайний, `lg` великий. */
  size?: "md" | "lg";
  /** Вимикає дію через `aria-disabled`. Кнопка лишається у фокусі. */
  disabled?: boolean;
  /** Пояснення під вимкненою кнопкою: чому вона недоступна. Показується лише разом з `disabled`. */
  disabledHint?: string;
};

const base =
  "inline-flex items-center justify-center rounded-control border font-body text-button " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const sizes = {
  md: "px-6 py-2",
  lg: "px-8 py-4",
};

const variants = {
  primary: {
    enabled: "cursor-pointer border-accent bg-accent text-surface hover:border-ink hover:bg-ink",
    disabled: "cursor-not-allowed border-line bg-line text-ink-muted",
  },
  secondary: {
    enabled: "cursor-pointer border-ink-muted text-ink hover:border-accent hover:bg-surface hover:text-accent",
    disabled: "cursor-not-allowed border-line text-ink-muted",
  },
};

/** Кнопка дизайн-системи. */
export function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  disabledHint,
  type = "button",
  onClick,
  "aria-describedby": describedBy,
  children,
  ...props
}: ButtonProps) {
  const hintId = useId();
  const showHint = disabled && Boolean(disabledHint);

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    // aria-disabled не блокує натискання сам, тому зупиняємо тут (зокрема відправлення форми).
    if (disabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    onClick?.(event);
  }

  return (
    <div className="inline-flex flex-col items-start gap-2">
      <button
        {...props}
        type={type}
        onClick={handleClick}
        aria-disabled={disabled || undefined}
        aria-describedby={[describedBy, showHint && hintId].filter(Boolean).join(" ") || undefined}
        className={`${base} ${sizes[size]} ${variants[variant][disabled ? "disabled" : "enabled"]}`}
      >
        {children}
      </button>
      {showHint && (
        <p id={hintId} className="font-body text-body text-ink-muted">
          {disabledHint}
        </p>
      )}
    </div>
  );
}
