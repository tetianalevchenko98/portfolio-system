"use client";

import type { StaticImageData } from "next/image";
import { useId, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type MouseEvent } from "react";

type CommonProps = {
  /** Вигляд: `primary` для головної дії, `secondary` для другорядної. */
  variant?: "primary" | "secondary";
  /** Розмір: `md` звичайний, `lg` великий. */
  size?: "md" | "lg";
  /** Іконка після тексту: одноколірний SVG з теки assets. Фарбується в колір тексту. */
  icon?: StaticImageData;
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

function content(children: React.ReactNode, icon?: StaticImageData) {
  return (
    <>
      {children}
      {icon && (
        // Маска, а не картинка: так іконка бере колір тексту в кожному стані.
        <span
          aria-hidden="true"
          className="size-4 shrink-0 bg-current mask-contain mask-center mask-no-repeat"
          style={{ maskImage: `url("${icon.src}")` }}
        />
      )}
    </>
  );
}

/** Кнопка дизайн-системи. З `href` рендериться як посилання з тим самим виглядом. */
export function Button(props: ButtonProps) {
  const hintId = useId();

  if (props.href !== undefined) {
    const { variant = "primary", size = "md", icon, children, ...anchorProps } = props;
    return (
      <a {...anchorProps} className={`${base} ${sizes[size]} ${variants[variant].enabled}`}>
        {content(children, icon)}
      </a>
    );
  }

  const {
    variant = "primary",
    size = "md",
    icon,
    disabled = false,
    disabledHint,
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
    <div className="inline-flex flex-col items-start gap-2">
      <button
        {...buttonProps}
        type={type}
        onClick={handleClick}
        aria-disabled={disabled || undefined}
        aria-describedby={[describedBy, showHint && hintId].filter(Boolean).join(" ") || undefined}
        className={`${base} ${sizes[size]} ${variants[variant][disabled ? "disabled" : "enabled"]}`}
      >
        {content(children, icon)}
      </button>
      {showHint && (
        <p id={hintId} className="font-body text-body text-ink-muted">
          {disabledHint}
        </p>
      )}
    </div>
  );
}
