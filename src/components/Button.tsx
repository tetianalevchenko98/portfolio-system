"use client";

import Link from "next/link";
import { useId, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from "react";

type CommonProps = {
  /** Вигляд: `primary` для головної дії, `secondary` для другорядної. */
  variant?: "primary" | "secondary";
  /** Розмір: `md` звичайний, `lg` великий. */
  size?: "md" | "lg";
  /** Іконка після тексту: вбудований SVG з `./icons`. Бере колір тексту. */
  icon?: ReactNode;
  /** Дозволяє кнопці чи посиланню розтягнутися на ширину батьківського блоку. */
  fullWidth?: boolean;
};

type ActionProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "disabled" | "className" | "style"> & {
    href?: undefined;
    /** Вимикає дію через `aria-disabled`. Кнопка лишається у фокусі. Для посилання не застосовується. */
    disabled?: boolean;
    /** Пояснення під вимкненою кнопкою: чому вона недоступна. Показується лише разом з `disabled`. */
    disabledHint?: string;
  };

type LinkProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "style"> & {
    /** Адреса. Якщо передана, кнопка стає посиланням `<a>`. */
    href: string;
    disabled?: never;
    disabledHint?: never;
  };

export type ButtonProps = ActionProps | LinkProps;

const base =
  "inline-flex items-center justify-center gap-2 rounded-control border font-body text-button " +
  // outline-accent без focus-visible: колір контуру не змінюється, тому контур зʼявляється одразу, без переходу.
  "outline-accent focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "transition duration-200 motion-reduce:transition-none";

const sizes = {
  md: "px-6 py-2",
  lg: "px-8 py-4",
};

const variants = {
  primary: {
    enabled:
      "cursor-pointer border-accent bg-accent text-surface hover:border-ink hover:bg-ink " +
      "active:border-ink active:bg-ink motion-safe:active:scale-97",
    disabled: "cursor-not-allowed border-line bg-line text-ink-muted",
  },
  secondary: {
    enabled:
      "cursor-pointer border-ink-muted text-ink hover:border-accent hover:bg-surface hover:text-accent " +
      "active:border-accent active:bg-line active:text-accent motion-safe:active:scale-97",
    disabled: "cursor-not-allowed border-line text-ink-muted",
  },
};

/** Кнопка дизайн-системи. З `href` рендериться як посилання з тим самим виглядом: внутрішні адреси (`/...`) через `Link`. */
export function Button(props: ButtonProps) {
  const hintId = useId();

  if (props.href !== undefined) {
    const { variant = "primary", size = "md", icon, fullWidth = false, children, ...anchorProps } = props;
    // Як у TextLink: якорі, пошта й зовнішні сайти — звичайний <a>.
    const Component = anchorProps.href.startsWith("/") ? Link : "a";
    return (
      <Component {...anchorProps} className={`${base} ${sizes[size]} ${variants[variant].enabled} ${fullWidth ? "w-full" : ""}`}>
        {children}
        {icon}
      </Component>
    );
  }

  const {
    variant = "primary",
    size = "md",
    icon,
    disabled = false,
    disabledHint,
    fullWidth = false,
    type = "button",
    onClick,
    "aria-describedby": describedBy,
    children,
    ...buttonProps
  } = props;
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
    <div className={`inline-flex flex-col gap-2 ${fullWidth ? "items-stretch" : "items-start"}`}>
      <button
        {...buttonProps}
        type={type}
        onClick={handleClick}
        aria-disabled={disabled || undefined}
        aria-describedby={[describedBy, showHint && hintId].filter(Boolean).join(" ") || undefined}
        className={`${base} ${sizes[size]} ${variants[variant][disabled ? "disabled" : "enabled"]}`}
      >
        {children}
        {icon}
      </button>
      {showHint && (
        <p id={hintId} className="font-body text-body text-ink-muted">
          {disabledHint}
        </p>
      )}
    </div>
  );
}
