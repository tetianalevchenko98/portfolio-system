import type { ReactNode } from "react";

// Дрібні предмети зі столу дизайнерки: прості SVG, кольори з токенів. Декоративні.
function Item({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className="block w-full fill-none stroke-ink"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export const deskItems = [
  // Стікер із загнутим кутиком.
  <Item key="sticker">
    <path d="M7 7H41V30L30 41H7Z" className="fill-line" />
    <path d="M30 41V30H41" className="fill-surface" />
    <path d="M14 17H34M14 24H27" />
  </Item>,
  // Олівець.
  <Item key="pencil">
    <path d="M7 41L11 29L32 8C34 6 36 6 38 8L40 10C42 12 42 14 40 16L19 37Z" className="fill-accent" />
    <path d="M7 41L11 29L19 37Z" className="fill-surface" />
    <path d="M28 12L36 20" className="stroke-surface" />
  </Item>,
  // Лінійка.
  <Item key="ruler">
    <rect x="2" y="17" width="44" height="14" rx="2" className="fill-surface" />
    <path d="M9 17V22M16 17V25M23 17V22M30 17V25M37 17V22" />
  </Item>,
  // Чашка кави.
  <Item key="coffee">
    <path d="M9 18H35V32C35 38 30 42 22 42C14 42 9 38 9 32Z" className="fill-surface" />
    <path d="M35 22C45 21 45 34 34 33" />
    <path d="M10 24H34" className="stroke-accent" />
    <path d="M17 12C14 9 20 8 17 5M27 12C24 9 30 8 27 5" />
  </Item>,
  // Курсор.
  <Item key="cursor">
    <path d="M13 5V37L21 30L26 43L33 40L28 28L39 27Z" className="fill-surface" />
  </Item>,
  // Кольоровий свотч.
  <Item key="swatch">
    <rect x="10" y="4" width="28" height="40" rx="4" className="fill-surface" />
    <path d="M10 8C10 6 12 4 14 4H34C36 4 38 6 38 8V17H10Z" className="fill-accent" />
    <path d="M10 17H38V30H10Z" className="fill-success" />
    <path d="M16 37H28" />
  </Item>,
];
